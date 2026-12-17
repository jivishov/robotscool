import { tr } from '../i18n/index.js';
import { SITES } from "../sim/suturing/sites.js";

// Row 1 is at the back of the synthetic workcell. Coordinates are schematic.
export const padMap = {
  A1: [24, 12], B1: [76, 12],
  A2: [24, 40], B2: [76, 40],
  A3: [24, 68], B3: [76, 68],
};

const separate = [["A1", "B1"], ["A2", "B2"], ["A3", "B3"]];
const continuous = [["A1", "B1", "A2", "B2", "A3", "B3"]];
const crossed = [["A1", "B2"], ["A2", "B1"]];
const shiftedCross = [["A2", "B3"], ["A3", "B2"]];

export const patternCatalog = [
  {
    id: "separate", title: tr('Separate bars'), paths: separate,
    description: tr('An interrupted pattern gives each row its own strand.'),
    tradeoff: tr('After each curved pass, a clip holds a short bridge over the same row. Count three finishes.'),
  },
  {
    id: "continuous", title: tr('Continuous zigzag'), paths: continuous,
    description: tr('A running pattern carries one thread through all three rows.'),
    tradeoff: tr('Between passes, the thread travels along the surface to the next entry. Count two diagonal links and one finish.'),
  },
  {
    id: "crossed", title: tr('Crossed pair'), paths: crossed,
    description: tr('Each needle pass enters on one row and exits on an adjacent row.'),
    tradeoff: tr('The two clipped bridges make an X on top of the pad. Follow each strand separately through the crossing.'),
  },
];

const samePath = (a, b) => a.length === b.length && a.every((site, i) => site === b[i]);
const samePair = (pass, a, b) =>
  (pass.fromSite === a && pass.toSite === b) || (pass.fromSite === b && pass.toSite === a);
const point = (p) => Array.isArray(p) && p.length === 3 && p.every(Number.isFinite);
const polyline = (points) => Array.isArray(points) && points.length >= 2 && points.every(point);
const at = (p, target) => Math.hypot(...p.map((v, i) => v - target[i])) < 0.0005;

// The two pad banks meet at x=0. Sample the height of the measured needle
// trace at that crossing. Two correct guide labels alone cannot earn a pass.
function sweptUnder(trace, entry, exit) {
  if (!polyline(trace) || !at(trace[0], entry) || !at(trace.at(-1), exit)) return false;
  const surfaceZ = Math.min(entry[2], exit[2]);
  return trace.some((next, index) => {
    const previous = trace[index - 1];
    if (!previous || previous[0] === next[0]) return false;
    const t = -previous[0] / (next[0] - previous[0]);
    return t >= 0 && t <= 1 && previous[2] + t * (next[2] - previous[2]) < surfaceZ - 1e-6;
  });
}

function drawnAcrossSeam(pass) {
  if (!pass.captured || !pass.drawn || pass.driver === pass.receiver ||
      !Object.hasOwn(SITES, pass.fromSite) || !Object.hasOwn(SITES, pass.toSite) ||
      pass.fromSite[0] === pass.toSite[0] || !point(pass.entry) || !point(pass.exit) ||
      !at(pass.entry, SITES[pass.fromSite]) || !at(pass.exit, SITES[pass.toSite])) return false;
  // The leading tip can emerge with the thread still outside. Credit the pass
  // only after the measured trailing eye follows it beneath the seam and out.
  return sweptUnder(pass.trace, pass.entry, pass.exit) && sweptUnder(pass.threadTrace, pass.entry, pass.exit);
}

function builtStrands(state) {
  return (state.strands || []).filter(strand => strand.sites.length);
}

function drawnPasses(strand) {
  return (strand.passes || []).filter(drawnAcrossSeam);
}

function joinsOnTop(path, from, to) {
  const top = Math.min(from[2], to[2]);
  return polyline(path) && at(path[0], from) && at(path.at(-1), to) &&
    path.every(p => p[2] >= top - 1e-6) && path.some(p => p[2] > top);
}

function finishedStitchRoute(strand) {
  const passes = drawnPasses(strand);
  if (!strand.finished || !point(strand.clip) || !passes.length ||
      !samePath(strand.sites, passes.flatMap(pass => [pass.fromSite, pass.toSite]))) return false;
  if (passes.length === 1) return at(strand.clip, passes[0].entry) && joinsOnTop(strand.closure, passes[0].exit, passes[0].entry);
  return at(strand.clip, passes.at(-1).exit) && strand.links?.length === passes.length - 1 &&
    strand.links.every((link, i) => joinsOnTop(link, passes[i].exit, passes[i + 1].entry));
}

function hasFinishedPattern(state, targets) {
  const strands = builtStrands(state);
  return strands.length === targets.length && targets.every(target =>
    strands.some(strand => finishedStitchRoute(strand) &&
      (samePath(strand.sites, target) || samePath(strand.sites, [...target].reverse()))));
}

function hasTransfer(state, from, to) {
  return state.events.some(event => event.type === "transfer" && event.from === from && event.to === to);
}

const firstRow = [
  'for entry in ["A1"]:',
  '    move("left", entry)',
  '    drive("left")',
  '    move("right", "catch")',
  '    catch_shuttle("right")',
  '    draw("right")',
  '    finish("left")',
].join('\n');

function crossedStarter(entry, exit) {
  return [
    'move("left", "' + entry + '")',
    'drive("left", "' + exit + '")',
    'move("right", "catch")',
    'catch_shuttle("right")',
    'draw("right")',
    'finish("left")',
  ].join('\n');
}

const missionDefinitions = [
  {
    id: "orient", domains: ["motion", "motion"],
    title: tr('Meet the two arms'), shortTitle: tr('Arm orientation'), eyebrow: tr('Orientation'),
    brief: tr('Spot the curved practice needle in Left’s jaw. Run the starter to move Left, then add a move that brings Right to its own ready mark.'),
    objectives: [tr('Left tip at ready'), tr('Right tip at ready')],
    hints: [
      tr('Watch the needle. Which arm still shows Home after the starter runs?'),
      tr('Each move takes two names in quotes. The first names an arm and the second names a position.'),
      tr('Copy the move onto a new line and change the first "left" to "right" on that line.'),
    ],
    starter: '# Watch the needle.\nmove("left", "ready")\n\n# Move Right to ready.\n',
    check(state) {
      return [state.arms.left.site === "ready", state.arms.right.site === "ready"];
    },
  },
  {
    id: "parallel", domains: ["motion", "motion"],
    title: tr('Move in parallel'), shortTitle: tr('Parallel motion'), eyebrow: tr('Coordination'),
    brief: tr('The needle arm and the receiving arm have separate ready marks. Start them together so both are moving during the same part of the trip.'),
    objectives: [tr('Both tips at ready'), tr('Travel to ready overlapped')],
    hints: [
      tr('Watch the first run. What is Right doing while Left is moving?'),
      tr('A parallel block starts one move for each arm on the same simulation clock.'),
      tr('Put with parallel(): above the two move lines and indent both by four spaces.'),
    ],
    starter: '# These moves run one after the other.\nmove("left", "ready")\nmove("right", "ready")\n',
    check(state) {
      return [
        ["left", "right"].every(arm => state.arms[arm].site === "ready"),
        state.events.some(event => event.type === "overlap" && event.ticks > 0 &&
          event.to.left === "ready" && event.to.right === "ready"),
      ];
    },
  },
  {
    id: "exchange", domains: ["motion", "motion"],
    title: tr('Exchange the needle'), shortTitle: tr('Needle handoff'), eyebrow: tr('Handoff'),
    brief: tr('Meet at the handoff marks. Have Right take the needle and send Left home. Watch which jaw closes before the other opens.'),
    objectives: [tr('Right received and holds the needle'), tr('Empty left arm parked at home')],
    hints: [
      tr('Run the two moves. Watch the gap between the jaws at their handoff marks.'),
      tr('The transfer command names the current holder first, then the receiving arm.'),
      tr('After the approach, add transfer("left", "right") and move("left", "home").'),
    ],
    starter: 'with parallel():\n    move("left", "handoff")\n    move("right", "handoff")\n\n# Pass the needle, then park the empty arm.\n',
    check(state) {
      const received = hasTransfer(state, "left", "right");
      return [received && state.holder === "right", received && state.arms.left.site === "home"];
    },
  },
  {
    id: "separate", domains: ["pattern", "pattern"],
    title: tr('Make interrupted stitches'), shortTitle: tr('Separate stitches'), eyebrow: tr('Interrupted'),
    brief: tr('Run the first row. Left drives the curved needle under the seam. Right catches it and draws the thread through. Extend the loop to clip a separate stitch on every row.'),
    objectives: [tr('A drawn pass across each row'), tr('Three separately clipped stitches')],
    targetPaths: separate,
    hints: [
      tr('A and B mark opposite banks. Watch row 1 from the side. Where does the tip emerge before Right catches it?'),
      tr('drive picks the exit on the opposite bank in the same row. Keep finish inside the loop to clip each stitch.'),
      tr('Extend the first line to for entry in ["A1", "A2", "A3"]: and keep the remaining lines indented.'),
    ],
    starter: '# Watch one stitch. Extend the entry list to sew all three.\n' + firstRow + '\n',
    check(state) {
      const passes = builtStrands(state).flatMap(drawnPasses);
      return [separate.every(([a, b]) => passes.some(pass => samePair(pass, a, b))), hasFinishedPattern(state, separate)];
    },
  },
  {
    id: "continuous", domains: ["pattern", "pattern"],
    title: tr('Sew a running line'), shortTitle: tr('Running stitch'), eyebrow: tr('Continuous'),
    brief: tr('Keep one strand for all three passes. Change when the clip closes so the thread links each exit to the next entry across the surface.'),
    objectives: [tr('All three row passes on one strand'), tr('Two surface links and one finish')],
    targetPaths: continuous,
    hints: [
      tr('Compare your pad with the target. Separate bars have gaps where a running line has diagonal links.'),
      tr('Keep the strand open when the loop moves from one row to the next. Close its clip after the loop.'),
      tr('Move finish("left") to the left margin. Leave draw("right") inside the loop.'),
    ],
    starter: '# The clip closes too soon. Change when finish runs.\n' + firstRow.replace('["A1"]', '["A1", "A2", "A3"]') + '\n',
    check(state) {
      const strands = builtStrands(state);
      const passes = strands.length === 1 ? drawnPasses(strands[0]) : [];
      return [separate.every(([a, b]) => passes.some(pass => samePair(pass, a, b))), hasFinishedPattern(state, continuous)];
    },
  },
  {
    id: "debug", domains: ["pattern", "pattern"],
    title: tr('Debug the crossed pair'), shortTitle: tr('Debug a crossing'), eyebrow: tr('Debugging'),
    brief: tr('Two stitches, four guides. The starter makes parallel bars. Change just the exit guides so the clipped stitches form the X in the target.'),
    objectives: [tr('Two clipped stitches use the four guides'), tr('Both diagonals cross rows 1 and 2')],
    targetPaths: crossed,
    hints: [
      tr('Run the starter. Follow the dashed needle routes in the diagrams from bank A to bank B.'),
      tr('The second argument of drive picks the exit. For a diagonal, choose an exit on the other row.'),
      tr('From A1, drive to "B2". From A2, drive to "B1". Keep the two finishes.'),
    ],
    starter: '# Bug: these exits make parallel bars.\n' + crossedStarter("A1", "B1") + '\n\n' + crossedStarter("A2", "B2") + '\n',
    check(state) {
      const strands = builtStrands(state);
      const sites = strands.flatMap(strand => strand.sites);
      return [strands.length === 2 && strands.every(strand => strand.sites.length === 2 && finishedStitchRoute(strand)) &&
        crossed.flat().every(site => sites.includes(site)), hasFinishedPattern(state, crossed)];
    },
  },
  {
    id: "challenge", domains: ["pattern", "pattern", "motion", "motion"],
    title: tr('Read a new pad layout'), shortTitle: tr('Read a new pad'), eyebrow: tr('Independent challenge'),
    brief: tr('Name the pattern on rows 2 and 3. Meet in parallel, pass the needle to Left and park Right. Then sew both routes with Left driving and Right catching.'),
    objectives: [tr('Target pattern identified'), tr('Clipped stitches match the target'), tr('Parallel approach and right-to-left exchange'), tr('Right parked, then caught both passes')],
    setup: { holder: "right" },
    targetPaths: shiftedCross,
    quiz: { prompt: tr('Which pattern does the target show?'), options: patternCatalog.map(({ id, title }) => ({ id, label: title })) },
    hints: [
      tr('Start with one target strand. Read its entry and exit before following the other.'),
      tr('Right holds the needle at first. Move both arms to handoff together, transfer to Left, then send Right home.'),
      tr('Drive from A2 to B3. Have Right catch and draw, then finish. Repeat with A3 and B2.'),
    ],
    starter: "# Identify the pattern, then program the arms.\n",
    check(state, answer) {
      const { events } = state;
      const transfer = events.findIndex(e => e.type === "transfer" && e.from === "right" && e.to === "left");
      const parked = events.findIndex((e, i) => i > transfer && e.type === "move" && e.arm === "right" && e.to === "home");
      const firstPierce = events.findIndex(e => e.type === "pierce");
      const together = events.slice(0, Math.max(0, transfer)).some(e =>
        e.type === "overlap" && e.ticks > 0 && e.to.left === "handoff" && e.to.right === "handoff");
      const strands = builtStrands(state);
      const passes = strands.flatMap(drawnPasses);
      return [
        answer === "crossed",
        hasFinishedPattern(state, shiftedCross),
        transfer >= 0 && together,
        transfer >= 0 && parked > transfer && firstPierce > parked && passes.length === 2 &&
          passes.every(p => p.driver === "left" && p.receiver === "right") &&
          strands.length === 2 && strands.every(finishedStitchRoute) &&
          state.holder === "left" && state.arms.right.site === "home",
      ];
    },
  },
];

export const lessons = missionDefinitions.map(({ check, domains, ...lesson }) => ({
  setup: { holder: "left" }, quiz: null, ...lesson, domains,
  assess(state, answer) {
    const result = check(state, answer);
    return lesson.objectives.map((label, index) => ({ label, met: Boolean(result[index]), domain: domains[index] }));
  },
}));

export default lessons;
