import { locale, tr } from '../../i18n/index.js';
import { compileSuturingProgram as compileProgram, ProgramError } from "../../learning/suturing-python.js";
import { CHORD, SWEEP, RADIUS, neutralRotation, guidedRoute, placeShuttle, topBridge } from "./shuttle.js";
import { solveArm, shuttleWristRoll, NEUTRAL_ROLL } from "./arm-model.js";
import { PAD, SITES } from "./sites.js";

const sideName = side => (side === 'left' ? tr('Left') : tr('Right')).toLocaleLowerCase(locale);

export { PAD, SITES };
export const POSES = Object.freeze(
  Object.fromEntries(
    ["left", "right"].map((side, i) => {
      const sign = i ? 1 : -1;
      return [
        side,
        {
          home: [sign * 0.122, 0.025, 0.12],
          ready: [sign * 0.089, -0.049, 0.105],
          handoff: [sign * CHORD / 2, -0.003, 0.111],
          ...Object.fromEntries(
            Object.entries(SITES).map(([name, [x, y]]) => [
              name,
              [x, y, PAD.hover],
            ]),
          ),
        },
      ];
    }),
  ),
);

const SIDES = ["left", "right"];
const subtract = (a, b) => a.map((value, i) => value - b[i]);
const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0);
const magnitude = (v) => Math.hypot(...v);
const distance = (a, b) => magnitude(subtract(a, b));
const lerp = (a, b, t) => a.map((v, i) => v + t * (b[i] - v));
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

function fail(text, line) {
  throw new ProgramError(text, line);
}
function armName(value, line) {
  if (!SIDES.includes(value)) fail(tr('Choose the "left" or "right" arm.'), line);
  return value;
}

// Exact v8 numerical handoff registers used a shorter straight carrier.
function atLegacyHandoff(side, position) {
  return distance(position, [side === "left" ? -0.014 : 0.014, -0.003, 0.111]) < 0.0001;
}

function siteAt(side, position) {
  if (atLegacyHandoff(side, position)) return "handoff";
  return (
    Object.entries(POSES[side]).find(
      ([, point]) => distance(point, position) < 0.001,
    )?.[0] ?? null
  );
}

function initialState({ holder = "left" } = {}) {
  armName(holder, 1);
  const arms = Object.fromEntries(
    SIDES.map((side) => [
      side,
      {
        position: [...POSES[side].home],
        site: "home",
        jaw: side === holder ? "closed" : "open",
        jawAmount: side === holder ? 0 : 1,
        moving: false,
        wristRoll: NEUTRAL_ROLL,
        pitchDegrees: -50,
      },
    ]),
  );
  return {
    arms,
    holder,
    shuttle: placeShuttle(arms[holder].position, "eye", neutralRotation(holder)),
    passage: null,
    strands: [],
    events: [],
    status: "idle",
    error: "",
    line: null,
    phase: tr('At home'),
    tick: 0,
  };
}

function pointSegmentDistance(point, a, b) {
  const delta = subtract(b, a);
  const t = clamp(
    dot(subtract(point, a), delta) / (dot(delta, delta) || 1),
    0,
    1,
  );
  return distance(point, lerp(a, b, t));
}

// Closest distance between finite 3D centre-lines, including clamped segment ends.
function segmentDistance(a, b, c, d) {
  const u = subtract(b, a),
    v = subtract(d, c),
    w = subtract(a, c);
  const uu = dot(u, u),
    vv = dot(v, v),
    uv = dot(u, v),
    uw = dot(u, w),
    vw = dot(v, w);
  const det = uu * vv - uv * uv;
  if (det > 1e-12) {
    const s = (uv * vw - vv * uw) / det;
    const t = (uu * vw - uv * uw) / det;
    if (s >= 0 && s <= 1 && t >= 0 && t <= 1)
      return distance(lerp(a, b, s), lerp(c, d, t));
  }
  return Math.min(
    pointSegmentDistance(a, c, d),
    pointSegmentDistance(b, c, d),
    pointSegmentDistance(c, a, b),
    pointSegmentDistance(d, a, b),
  );
}

function links(points) {
  // Conservative centreline capsules for the moving links and gripper; not CAD mesh contact.
  return [
    [points.shoulder, points.elbow, 0.019],
    [points.elbow, points.wrist, 0.018],
    [points.wrist, points.palm, 0.013],
    [points.palm, points.tip, 0.008],
  ];
}

// The two lower boxes are the visible mounting tray. Bounds are intentionally
// conservative at rounded corners. A 0.05 mm tolerance permits tip contact.
const fixtures = [
  { name: tr('Pad'), w: PAD.halfWidth, d: PAD.halfDepth, h: PAD.height },
  { name: tr('Tray'), w: 0.077, d: 0.092, h: 0.0093 },
  { name: tr('Tray'), w: 0.085, d: 0.099, h: 0.0058 },
];

function segmentEntersBox(a, b, min, max) {
  let first = 0,
    last = 1;
  for (let i = 0; i < 3; i++) {
    const delta = b[i] - a[i];
    if (Math.abs(delta) < 1e-12) {
      if (a[i] < min[i] || a[i] > max[i]) return false;
    } else {
      const t1 = (min[i] - a[i]) / delta;
      const t2 = (max[i] - a[i]) / delta;
      first = Math.max(first, Math.min(t1, t2));
      last = Math.min(last, Math.max(t1, t2));
      if (first > last) return false;
    }
  }
  return true;
}

function guardFixture(side, segments, line) {
  const [palm, tip, radius] = segments.at(-1);
  // A slender blunt tool extends beyond the jaw. Its centreline can touch a
  // marked pad site while the gripper body must maintain clearance.
  const nose = lerp(palm, tip, 1 - 0.019 / distance(palm, tip));
  const shaped = [
    ...segments.slice(0, -1),
    [palm, nose, radius],
    [nose, tip, 0],
  ];
  for (const [a, b, r] of shaped) {
    if (Math.min(a[2], b[2]) < r - 0.00005)
      fail(tr('Table obstruction under the {side} arm.', {side: sideName(side)}), line);
    for (const { name, w, d, h } of fixtures) {
      if (Math.min(a[2], b[2]) >= h + r - 0.00005) continue;
      const min = [-w - r, -d - r, -r];
      const max = [w + r, d + r, h + r - 0.00005];
      if (segmentEntersBox(a, b, min, max)) {
        fail(
          tr('{name} obstruction. Lift the {side} tool to clear the fixture.', {name, side: sideName(side)}),
          line,
        );
      }
    }
  }
}

function guardBounds(side, [x, y, z], line) {
  if (Math.abs(x) > 0.19 || y < -0.13 || y > 0.12 || z > 0.22 || z < 0.002) {
    fail(
      tr('Workspace limit on the {side} arm. Return the target to the work area.', {side: sideName(side)}),
      line,
    );
  }
}

function guardPose(positions, line, pitches = {}) {
  const limbs = {};
  for (const side of SIDES) {
    const point = positions[side];
    const [x, y, z] = point;
    guardBounds(side, point, line);
    if (
      Math.abs(x) <= PAD.halfWidth &&
      Math.abs(y) <= PAD.halfDepth &&
      z < PAD.height - 0.00005
    ) {
      fail(
        tr('Pad obstruction. The tool cannot pass below the pad surface.'),
        line,
      );
    }
    const pose = solveArm(side, point, pitches[side]);
    if (!Number.isFinite(pose.error) || pose.error > 0.002) {
      fail(
        tr('Workspace limit on the {side} arm. This pose exceeds the arm\'s reach or joint limits.', {side: sideName(side)}),
        line,
      );
    }
    limbs[side] = links(pose.points);
    guardFixture(side, limbs[side], line);
  }
  for (const [a, b, radiusA] of limbs.left) {
    for (const [c, d, radiusB] of limbs.right) {
      if (segmentDistance(a, b, c, d) < radiusA + radiusB) {
        fail(
          tr('Arm collision. The arms need more clearance along this path. Park one arm or separate their targets.'),
          line,
        );
      }
    }
  }
}

function defaultFrame() {
  return new Promise((resolve) => {
    if (typeof requestAnimationFrame === "function")
      requestAnimationFrame(resolve);
    else setTimeout(() => resolve(performance.now()), 16);
  });
}

export function createEngine({
  onChange = () => {},
  onEvent = () => {},
  speed = 1,
  frame = defaultFrame,
} = {}) {
  let state = initialState();
  let rotation = neutralRotation("left");
  let route = null;
  let catchHome = null;
  let token = 0;
  let activeSpeed = clamp(Number(speed) || 1, 0.25, 12);
  const interrupted = Symbol("interrupted");
  function publish(simulatedMs = 0) {
    if (state.status === "running") {
      const sh = state.shuttle;
      const a = subtract(sh.middle, sh.eye), b = subtract(sh.tip, sh.eye);
      const normal = [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
      for (const side of SIDES) {
        const arm = state.arms[side];
        const gripping = side === state.holder || arm.jawAmount < 1 &&
          [sh.tip, sh.eye, sh.middle].some(pt => distance(arm.position, pt) < .0012);
        if (gripping && simulatedMs > 0) {
          const target = shuttleWristRoll(side, arm.position, normal, arm.wristRoll, arm.pitchDegrees);
          // Opposing jaw flats admit roll solutions separated by a half-turn.
          // Slew within the motor limits while the pivot collet keeps the tool seated.
          const maxStep = 4 * simulatedMs / 1000;
          arm.wristRoll += clamp(target - arm.wristRoll, -maxStep, maxStep);
        }
      }
    }
    onChange(state);
  }
  function ensureActive(run) {
    if (run !== token) throw interrupted;
  }
  function event(type, data = {}) {
    const value = { type, line: state.line, tick: state.tick, ...data };
    state.events.push(value);
    if (state.events.length > 1024) state.events.shift();
    const before = token;
    onEvent(value, state);
    if (before !== token) throw interrupted;
  }
  function positionShuttle(end = state.shuttle.heldAt) {
    state.shuttle = placeShuttle(state.arms[state.holder].position, end, rotation);
  }
  const positions = () => Object.fromEntries(SIDES.map(side => [side, state.arms[side].position]));
  function stopMotion() {
    for (const side of SIDES) state.arms[side].moving = false;
  }

  async function animate(duration, run, update) {
    const start = await frame();
    ensureActive(run);
    let previous = start,
      elapsed = 0;
    while (elapsed < duration) {
      const now = await frame();
      ensureActive(run);
      const step = Math.min(duration - elapsed, clamp(now - previous, 1, 50) * activeSpeed);
      elapsed += step;
      previous = now;
      update(Math.min(1, elapsed / duration));
      state.tick++;
      publish(step);
      ensureActive(run);
    }
  }

  function guardNext(next, line) {
    guardPose(next, line, {left: state.arms.left.pitchDegrees, right: state.arms.right.pitchDegrees});
  }
  async function tiltArms(driver, receiver, driverPitch, receiverPitch, run, line) {
    const start = { left: state.arms.left.pitchDegrees, right: state.arms.right.pitchDegrees };
    const targets = { [driver]: driverPitch, [receiver]: receiverPitch };
    const spread = Math.max(...SIDES.map(s => Math.abs(targets[s] - start[s])));
    if (!spread) return;
    let last = 0;
    await animate(250, run, t => {
      const count = Math.max(1, Math.ceil(spread * (t - last)));
      for (let i=1; i<=count; i++) {
        const u = last + (t-last)*i/count;
        const pitches = Object.fromEntries(SIDES.map(s => [s, start[s] + u*(targets[s]-start[s])]));
        guardPose(positions(), line, pitches);
        for (const side of SIDES) state.arms[side].pitchDegrees = pitches[side];
      }
      last = t;
    });
  }
  async function travel(targets, run, line, record = true, onSample = null) {
    const starts = Object.fromEntries(
      SIDES.map((side) => [side, [...state.arms[side].position]]),
    );
    const from = Object.fromEntries(
      SIDES.map((side) => [side, state.arms[side].site]),
    );
    const sides = Object.keys(targets);
    const lengths = Object.fromEntries(
      sides.map((side) => [side, distance(starts[side], targets[side])]),
    );
    const longest = Math.max(...Object.values(lengths));
    let overlapTicks = 0;
    for (const side of sides)
      state.arms[side].moving = lengths[side] > 0.000001;
    const duration = Math.max(90, (longest / 0.225) * 1000);
    let lastFraction = 0;
    if (longest > 0.000001)
      await animate(duration, run, (progress) => {
        // Subdivide the swept trajectory spatially even with throttled frames or accelerated playback.
        const end = progress * progress * (3 - 2 * progress);
        const samples = Math.max(
          1,
          Math.ceil(((end - lastFraction) * longest) / 0.0015),
        );
        for (let i = 1; i <= samples; i++) {
          const t = lastFraction + ((end - lastFraction) * i) / samples;
          const next = { ...starts };
          for (const side of sides)
            next[side] = lerp(starts[side], targets[side], t);
          guardNext(next, line);
          let shuttle = null;
          if (sides.includes(state.holder)) {
            shuttle = placeShuttle(next[state.holder], state.shuttle.heldAt, rotation);
            guardFreeShuttle(shuttle, line);
          }
          for (const side of sides) {
            state.arms[side].position = next[side];
            state.arms[side].site = siteAt(side, next[side]);
          }
          if (shuttle) state.shuttle = shuttle;
          onSample?.();
        }
        if (
          SIDES.every((side) => (lengths[side] ?? 0) > 0.000001) &&
          end > lastFraction
        )
          overlapTicks++;
        lastFraction = end;
      });
    ensureActive(run);
    for (const side of sides) {
      const arm = state.arms[side];
      arm.site = siteAt(side, arm.position);
      arm.moving = false;
      if (record && lengths[side] > 0.000001)
        event("move", {
          arm: side,
          side,
          from: from[side],
          to: arm.site,
          position: [...arm.position],
        });
    }
    if (record && overlapTicks) {
      const to = Object.fromEntries(
        SIDES.map((side) => [side, state.arms[side].site]),
      );
      event("overlap", { from, to, ticks: overlapTicks });
    }
  }

  // Guided retraction and catching may need a side approach when the arms
  // are crossed. Check every candidate against the same swept pose guard.
  // A learner's ordinary move remains straight and can report an obstruction.
  async function assistedMove(side, target, run, line) {
    const start = state.arms[side].position;
    const fixed = positions();
    function clear(a, b) {
      const samples = Math.max(1, Math.ceil(distance(a, b) / 0.0015));
      try {
        for (let i = 1; i <= samples; i++)
          guardNext({ ...fixed, [side]: lerp(a, b, i / samples) }, line);
        return true;
      } catch (error) {
        if (error instanceof ProgramError) return false;
        throw error;
      }
    }
    if (!clear(start, target)) {
      const mid = lerp(start, target, 0.5);
      const candidates = [start, target, mid].flatMap(p =>
        [-0.065, 0.065, 0].flatMap(offset => [0.025, 0.075, 0.125].map(lift =>
          [p[0], clamp(p[1] + offset, -0.12, 0.11), p[2] + lift])));
      candidates.sort((a,b) => distance(start,a)+distance(a,target)-distance(start,b)-distance(b,target));
      const waypoint = candidates.find(p => clear(start, p) && clear(p, target));
      if (!waypoint) fail(tr('The receiving path is obstructed. Start the pass from the other bank, or exchange the shuttle and retry.'), line);
      await travel({ [side]: waypoint }, run, line, false);
    }
    await travel({ [side]: target }, run, line, false);
  }

  function targetFor(action) {
    const [which, target, y, z] = action.args;
    const side = armName(which, action.line);
    if (action.kind === "move_to") {
      const xyz = [target, y, z];
      if (
        xyz.some(
          (value) => typeof value !== "number" || !Number.isFinite(value),
        )
      ) {
        fail(
          tr('move_to needs three numeric coordinates in millimetres.'),
          action.line,
        );
      }
      const point = xyz.map((value) => value / 1000);
      guardBounds(side, point, action.line);
      return [side, point];
    }
    if (target === "catch") {
      if (state.passage?.stage !== "emerged" || side !== state.passage.receiver)
        fail(tr('The receiving arm can align at catch after the shuttle tip emerges.'), action.line);
      return [side, state.shuttle.tip];
    }
    if (typeof target !== "string" || !Object.hasOwn(POSES[side], target)) {
      fail(
        tr('Choose home, ready, handoff, or a marked site from A1 to B3.'),
        action.line,
      );
    }
    return [side, POSES[side][target]];
  }

  function checkHolder(side, line) {
    if (state.holder !== side || state.arms[side].jaw !== "closed") {
      fail(
        tr('The {side} arm needs to hold the carrier. It is in the {holder} gripper.', {side: sideName(side), holder: sideName(state.holder)}),
        line,
      );
    }
  }

  async function stageEntry(side, run, line) {
    checkHolder(side, line);
    const site = namedHover(side, line);
    const strand = openStrand();
    if (strand?.sites.at(-1) === site)
      fail(tr('The current strand already ends at {site}. Move to a different site.', {site}), line);
    // Older drafts addressed the original wider targets by coordinates.
    // A saved coordinate still registers its named port, with a visible approach.
    await travel({ [side]: POSES[side][site] }, run, line, false);
    state.phase = tr('Touching {site}', {site});
    await travel({ [side]: SITES[site] }, run, line, false);
    ensureActive(run);
    const current = strand ?? newStrand();
    current.sites.push(site);
    current.pending = site;
    event("anchor", {
      arm: side,
      side,
      site,
      strand: state.strands.length - 1,
    });
    publish();
    ensureActive(run);
    state.phase = tr('Lifting from {site}', {site});
    await travel({ [side]: POSES[side][site] }, run, line, false);
  }

  async function transfer(from, to, run, line) {
    if (from === to) fail(tr('Transfer needs a different receiving arm.'), line);
    checkHolder(from, line);
    if (state.arms[to].jaw !== "open")
      fail(tr('The receiver needs an open gripper.'), line);
    if (SIDES.every(side => atLegacyHandoff(side, state.arms[side].position))) {
      state.phase = tr('Spacing the jaws for the curved shuttle');
      await travel({ left: POSES.left.handoff, right: POSES.right.handoff }, run, line, false);
    }
    const aligned = SIDES.every(
      (side) =>
        distance(state.arms[side].position, POSES[side].handoff) < 0.003,
    );
    if (
      !aligned ||
      distance(state.arms.left.position, state.arms.right.position) > CHORD + 0.003
    ) {
      fail(
        tr('Transfer blocked. Bring both tips to their handoff poses before exchanging the carrier.'),
        line,
      );
    }
    // Align the free end of the rigid shuttle with the receiving jaw before closing.
    await turnTool(neutralRotation(state.shuttle.heldAt === "eye" ? from : to), run, line);
    const otherEnd = state.shuttle.heldAt === "eye" ? "tip" : "eye";
    await exchangeGrip(from, to, otherEnd, run, line);
    event("transfer", { from, to });
  }

  function namedHover(side, line) {
    const p = state.arms[side].position;
    const site = Object.keys(SITES).find(name => {
      const [x, y] = SITES[name];
      const oldHover = [Math.sign(x) * 0.034, Math.sign(y) * 0.052, PAD.hover];
      return distance(p, POSES[side][name]) < 0.002 || distance(p, oldHover) < 0.002;
    });
    if (!site) fail(tr('Move the carrier to a marked site before starting a passage.'), line);
    return site;
  }
  function openStrand() {
    const s = state.strands.at(-1);
    return s && !s.finished ? s : null;
  }
  function newStrand() {
    const s = { sites: [], passes: [], links: [], closure: null, pending: null, finished: false };
    state.strands.push(s);
    return s;
  }

  function guardFreeShuttle(shuttle, line) {
    for (let i = 1; i < shuttle.points.length; i++) {
      const a = shuttle.points[i-1], b = shuttle.points[i];
      const z = Math.min(a[2], b[2]);
      if (z < -0.00005) fail(tr('Table obstruction. Lift the freely carried shuttle.'), line);
      for (const f of fixtures) {
        if (z >= f.h - 0.00005) continue;
        if (segmentEntersBox(a,b,[-f.w,-f.d,0], [f.w,f.d,f.h-0.00005]))
          fail(tr('{name} obstruction. Lift the free shuttle. Only a guided pass can go below a port.', {name: f.name}), line);
      }
    }
  }

  async function turnTool(target, run, line) {
    const start = rotation.clone(), angle = start.angleTo(target);
    if (angle < 0.00001) return;
    let previous = 0;
    await animate(230, run, t => {
      const n = Math.max(1, Math.ceil((t-previous)*angle*CHORD / 0.001));
      for (let i = 1; i <= n; i++) {
        const q = start.clone().slerp(target, previous + (t-previous)*i/n);
        const candidate = placeShuttle(state.arms[state.holder].position, state.shuttle.heldAt, q);
        guardFreeShuttle(candidate, line);
        rotation = q;
        state.shuttle = candidate;
      }
      previous = t;
    });
  }
  async function jaw(side, closed, run) {
    const arm = state.arms[side], start = arm.jawAmount, end = closed ? 0 : 1;
    await animate(160, run, t => { arm.jawAmount = start + t * (end - start); });
    arm.jaw = closed ? "closed" : "open";
  }
  async function exchangeGrip(from, to, end, run, line) {
    checkHolder(from, line);
    if (state.arms[to].jaw !== "open" || distance(state.arms[to].position, state.shuttle[end]) > 0.0012)
      fail(tr('The open receiving jaw must align with the exposed shuttle before catching it.'), line);
    state.phase = tr('Closing receiving gripper');
    await jaw(to, true, run);
    state.holder = to;
    positionShuttle(end);
    state.phase = tr('Opening giving gripper');
    await jaw(from, false, run);
  }

  // If a learner handed off at the midpoint, the new owner holds the leading end.
  // The partner steadies the middle while the new owner indexes its jaw onto the eye.
  async function indexEye(driver, receiver, run, line) {
    if (state.shuttle.heldAt === "eye") return;
    const original = [...state.arms[receiver].position];
    await travel({ [driver]: POSES[driver].handoff }, run, line, false);
    await turnTool(neutralRotation(receiver), run, line);
    await assistedMove(receiver, state.shuttle.middle, run, line);
    await exchangeGrip(driver, receiver, "middle", run, line);
    await assistedMove(driver, POSES[driver].home, run, line);
    // The support jaw turns the shuttle so the eye faces the new driving jaw.
    await turnTool(neutralRotation(driver), run, line);
    await assistedMove(driver, state.shuttle.eye, run, line);
    await exchangeGrip(receiver, driver, "eye", run, line);
    await assistedMove(receiver, original, run, line);
  }

  function appendCrossing(previous, next, passage, side, line) {
    // Surface intersections come from the actual swept leading endpoint, including
    // sub-frame steps. A requested site never counts as an observed crossing.
    const crossedDown = previous[2] >= PAD.height && next[2] < PAD.height;
    const crossedUp = previous[2] < PAD.height && next[2] >= PAD.height;
    if (crossedDown || crossedUp) {
      const crossing = lerp(previous, next, (PAD.height - previous[2]) / (next[2] - previous[2]));
      const site = crossedDown ? passage.fromSite : passage.toSite;
      if (distance(crossing, SITES[site]) > 0.0005)
        fail(tr('The shuttle missed the selected guide opening. Reset and realign.'), line);
      if (crossedDown) {
        passage.entry = crossing;
        passage.trace.push(crossing);
        event("pierce", { arm: side, site, position: crossing });
      } else {
        passage.exit = crossing;
        passage.trace.push(crossing);
        event("emerge", { arm: side, site, position: crossing });
      }
    }
    if (next[2] < PAD.height) {
      passage.minZ = Math.min(passage.minZ, next[2]);
      passage.trace.push([...next]);
    }
  }

  async function sweep(start, end, side, drawing, run, line) {
    const p = state.passage;
    let last = start;
    state.arms[side].moving = true;
    await animate(drawing ? 730 : 850, run, progress => {
      const angle = start + (end - start) * progress;
      const count = Math.max(1, Math.ceil(Math.abs(angle - last) * RADIUS / 0.00065));
      for (let i = 1; i <= count; i++) {
        const pose = route.pose(last + (angle - last) * i / count);
        const point = drawing ? pose.tip : pose.eye;
        const next = { ...positions(), [side]: point };
        guardNext(next, line);
        const previous = state.shuttle;
        state.arms[side].position = point;
        state.arms[side].site = null;
        rotation = pose.rotation;
        positionShuttle(drawing ? "tip" : "eye");
        if (drawing) {
          // Measure the threaded eye instead of crediting passage from tip travel alone.
          if (state.shuttle.eye[2] < PAD.height) {
            if (!p.eyeBelow) {
              const t = (PAD.height - previous.eye[2]) / (state.shuttle.eye[2] - previous.eye[2]);
              p.threadTrace.push(lerp(previous.eye, state.shuttle.eye, t));
            }
            p.eyeBelow = true;
            p.threadTrace.push([...state.shuttle.eye]);
          }
          if (p.eyeBelow && previous.eye[2] < PAD.height && state.shuttle.eye[2] >= PAD.height) {
            const t = (PAD.height - previous.eye[2]) / (state.shuttle.eye[2] - previous.eye[2]);
            const out = lerp(previous.eye, state.shuttle.eye, t);
            if (distance(out, SITES[p.toSite]) < 0.0005) { p.eyeExit = out; p.threadTrace.push(out); }
          }
        } else appendCrossing(previous.tip, state.shuttle.tip, p, side, line);
      }
      last = angle;
    });
    state.arms[side].moving = false;
  }
  async function drive(side, destination, run, line) {
    checkHolder(side, line);
    if (state.passage) fail(tr('Catch and draw the current shuttle before starting another pass.'), line);
    const fromSite = namedHover(side, line);
    const toSite = destination ?? ((fromSite[0] === "A" ? "B" : "A") + fromSite[1]);
    if (typeof toSite !== "string" || !Object.hasOwn(SITES, toSite) || fromSite[0] === toSite[0])
      fail(tr('Choose an exit on the opposite bank of the practice seam.'), line);
    const pending = openStrand()?.pending;
    if (pending && pending !== fromSite) fail(tr('Start the pending pass at {site}.', {site: pending}), line);
    const receiver = side === "left" ? "right" : "left";
    catchHome = [...state.arms[receiver].position];
    route = guidedRoute(SITES[fromSite], SITES[toSite]);
    state.phase = tr('Indexing shuttle grip');
    await indexEye(side, receiver, run, line);
    if (fromSite[1] === toSite[1] && (side === "left") !== (fromSite[0] === "A"))
      await tiltArms(side, receiver, -30, -90, run, line);
    const previous = openStrand()?.passes.at(-1);
    const link = previous ? await laySurface(side, previous.eyeExit, SITES[fromSite], run, line) : null;
    const start = -route.halfAngle - 0.18;
    const end = route.halfAngle + 0.18;
    const begin = route.pose(start);
    state.phase = tr('Aligning at {site}', {site: fromSite});
    // Orient in clear air, then descend with the entire shuttle tangent to the guide.
    const high = [begin.eye[0], begin.eye[1], Math.max(0.118, begin.eye[2] + 0.012)];
    await travel({ [side]: high }, run, line, false);
    await turnTool(begin.rotation, run, line);
    await travel({ [side]: begin.eye }, run, line, false);
    state.passage = { site: fromSite, fromSite, toSite, driver: side, receiver, stage: "driving",
      entry: null, exit: null, trace: [], minZ: PAD.height, captured: false, drawn: false,
      eyeBelow: false, eyeExit: null, threadTrace: [], link };
    state.phase = tr('Driving {from} → {to}', {from: fromSite, to: toSite});
    await sweep(start, end, side, false, run, line);
    const p = state.passage;
    if (!p.entry || !p.exit || p.minZ > PAD.height - 0.001 || !p.trace.some(
      (v, i, arr) => i && v[0] * arr[i-1][0] <= 0 && v[2] < PAD.height - 0.001))
      fail(tr('The tip must enter, pass beneath the seam and emerge at the exit.'), line);
    p.stage = "emerged";
    state.phase = tr('Tip exposed at {site}', {site: toSite});
  }

  async function catchShuttle(side, run, line) {
    const p = state.passage;
    if (!p || p.stage !== "emerged") fail(tr('Drive the shuttle through a guide before catching it.'), line);
    if (side !== p.receiver) fail(tr('The {side} arm is the receiver for this pass.', {side: sideName(p.receiver)}), line);
    await exchangeGrip(p.driver, side, "tip", run, line);
    p.captured = true;
    p.stage = "captured";
    event("capture", { arm: side, from: p.driver, to: side, position: [...state.shuttle.tip] });
  }

  async function draw(side, run, line) {
    const p = state.passage;
    if (!p || p.stage !== "captured" || side !== p.receiver)
      fail(tr('Align and close the receiving jaw on the emerged shuttle before drawing it through.'), line);
    const driver = p.driver;
    checkHolder(side, line);
    p.stage = "drawing";
    state.phase = tr('Clearing the driving arm');
    await assistedMove(driver, POSES[driver].home, run, line);
    state.phase = tr('Drawing eye through {site}', {site: p.toSite});
    const start = route.halfAngle + 0.18;
    await sweep(start, start + SWEEP, side, true, run, line);
    if (!p.eyeExit) fail(tr('The threaded eye has not cleared the exit guide.'), line);
    p.stage = "returning";
    state.phase = tr('Returning the shuttle');
    await travel({ [side]: POSES[side].handoff }, run, line, false);
    await turnTool(neutralRotation(driver), run, line);
    await travel({ [driver]: state.shuttle.eye }, run, line, false);
    await exchangeGrip(side, driver, "eye", run, line);
    await assistedMove(side, catchHome, run, line);
    await travel({ [driver]: POSES[driver][p.toSite] }, run, line, false);
    await tiltArms(driver, side, -50, -50, run, line);
    p.drawn = true;
    const s = openStrand() ?? newStrand();
    if (p.link) s.links.push(p.link);
    if (!s.pending) {
      s.sites.push(p.fromSite);
      event("anchor", { arm: driver, side: driver, site: p.fromSite, strand: state.strands.length - 1 });
    }
    s.pending = null;
    s.sites.push(p.toSite);
    s.passes.push({ ...p, stage: "drawn" });
    event("draw", { arm: side, site: p.toSite, position: p.eyeExit });
    event("anchor", { arm: driver, side: driver, site: p.toSite, strand: state.strands.length - 1 });
    state.phase = tr('Pass drawn at {site}', {site: p.toSite});
    state.passage = null;
    route = null;
  }
  async function anchor(side, run, line) {
    checkHolder(side, line);
    const site = namedHover(side, line), s = openStrand();
    if (!s?.pending) return stageEntry(side, run, line);
    if (s.pending === site)
      fail(tr('The current strand already ends at {site}. Move to a different site.', {site}), line);
    // Paired legacy anchors run the same physical traversal as the explicit commands.
    await travel({ [side]: POSES[side][s.pending] }, run, line, false);
    await drive(side, site, run, line);
    const receiver = state.passage.receiver;
    await assistedMove(receiver, state.shuttle.tip, run, line);
    await catchShuttle(receiver, run, line);
    await draw(receiver, run, line);
  }

  async function laySurface(side, from, to, run, line) {
    state.phase = tr('Laying the surface strand');
    await travel({[side]: from}, run, line, false);
    const measured = [[...state.shuttle.eye]];
    const capture = () => {
      const p = state.shuttle.eye;
      if (distance(measured.at(-1), p) >= 0.001) measured.push([...p]);
    };
    for (const target of topBridge(from, to).slice(1))
      await travel({[side]: target}, run, line, false, capture);
    if (distance(measured.at(-1), state.shuttle.eye) > 0.000001) measured.push([...state.shuttle.eye]);
    return measured;
  }

  async function execute(action, run) {
    const { kind, line } = action;
    state.line = line;
    if (state.passage?.stage === "interrupted")
      fail(tr('Reset the pad to clear the interrupted pass, then run your corrected program.'), line);
    if (state.passage && !["catch_shuttle", "draw"].includes(kind)) {
      if (kind !== "move" && kind !== "move_to" || action.args[0] !== state.passage.receiver ||
          state.passage.stage !== "emerged")
        fail(tr('The shuttle is in the guide. Align the receiving arm at catch, catch the shuttle, then draw.'), line);
    }
    if (kind === "parallel" || kind === "move" || kind === "move_to") {
      const moves = kind === "parallel" ? action.moves : [action];
      const targets = Object.fromEntries(moves.map(targetFor));
      state.phase =
        kind === "parallel"
          ? tr('Moving both arms')
          : tr('Moving {side} arm', {side: sideName(moves[0].args[0])});
      if (kind === "move" && action.args[1] === "catch")
        await assistedMove(action.args[0], state.shuttle.tip, run, line);
      else await travel(targets, run, line);
      return;
    }
    const side = armName(action.args[0], line);
    if (kind === "drive") return drive(side, action.args[1], run, line);
    if (kind === "catch_shuttle") return catchShuttle(side, run, line);
    if (kind === "draw") return draw(side, run, line);
    if (kind === "transfer")
      return transfer(side, armName(action.args[1], line), run, line);
    if (kind === "anchor") return anchor(side, run, line);
    checkHolder(side, line);
    const strand = state.strands.at(-1);
    if (!strand || strand.finished || strand.sites.length < 2 || strand.pending || !strand.passes.length) {
      fail(
        tr('Finish needs an open strand with at least two different anchored sites.'),
        line,
      );
    }
    const restingPose = [...state.arms[side].position];
    const pass = strand.passes.at(-1);
    if (state.shuttle.heldAt !== "eye") await indexEye(side, side === "left" ? "right" : "left", run, line);
    if (strand.passes.length === 1)
      strand.closure = await laySurface(side, pass.eyeExit, pass.entry, run, line);
    else await travel({ [side]: pass.eyeExit }, run, line, false);
    state.phase = tr('Fastening the bench clip');
    await animate(180, run, () => {});
    strand.clip = [...state.shuttle.eye];
    ensureActive(run);
    strand.finished = true;
    await travel({[side]: restingPose}, run, line, false);
    event("finish", {
      arm: side,
      side,
      strand: state.strands.length - 1,
      sites: [...strand.sites],
    });
  }

  return {
    get state() {
      return state;
    },
    setSpeed(value) {
      if (Number.isFinite(value)) activeSpeed = clamp(value, 0.25, 12);
    },
    reset(options = {}) {
      token++;
      state = initialState(options);
      rotation = neutralRotation(state.holder);
      route = null;
      catchHome = null;
      publish();
      return state;
    },
    stop() {
      if (state.status !== "running") return state;
      token++;
      stopMotion();
      // Cancel a partially completed grip exchange in a coherent single-owner state.
      for (const side of SIDES) {
        state.arms[side].jaw = side === state.holder ? "closed" : "open";
        state.arms[side].jawAmount = side === state.holder ? 0 : 1;
      }
      const p = state.passage;
      // A fully emerged or fully captured shuttle can resume from that checkpoint.
      // A stop during actual insertion, release or return requires a fresh setup.
      if (p && !(p.stage === "emerged" && state.holder === p.driver) &&
          !(p.stage === "captured" && state.holder === p.receiver))
        p.stage = "interrupted";
      state.status = "stopped";
      state.phase = tr('Motion stopped');
      event("stop");
      publish();
      return state;
    },
    async run(source) {
      if (state.status === "running") return state;
      const run = ++token;
      state.error = "";
      state.line = null;
      state.status = "running";
      try {
        const actions = compileProgram(source);
        for (const action of actions) {
          if (run !== token) return state;
          await execute(action, run);
          ensureActive(run);
          publish();
        }
        if (run !== token) return state;
        state.status = "complete";
        state.phase = tr('Program complete');
        event("complete");
      } catch (error) {
        if (error === interrupted || run !== token) return state;
        stopMotion();
        state.status = "blocked";
        state.error = error.message;
        state.line = error.line ?? state.line;
        state.phase = tr('Program blocked');
        event("blocked", { message: error.message });
      }
      publish();
      return state;
    },
  };
}
