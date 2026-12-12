import assert from "node:assert/strict";
import test from "node:test";
import { createEngine, PAD, SITES } from "../src/sim/suturing/engine.js";
import { solveArm } from "../src/sim/suturing/arm-model.js";
import { CHORD } from "../src/sim/suturing/shuttle.js";

function bench(options = {}) {
  let clock = 0;
  return createEngine({ frame: async () => (clock += 20), speed: 12, ...options });
}
const gap = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]));
const near = (a, b, tolerance = 0.0001) => assert.ok(gap(a,b) <= tolerance, `gap = ${gap(a,b)}`);
const source = (from, to, driver = "left") => {
  const receiver = driver === "left" ? "right" : "left";
  return [
    `move("${driver}", "${from}")`,
    `drive("${driver}", "${to}")`,
    `move("${receiver}", "catch")`,
    `catch_shuttle("${receiver}")`,
    `draw("${receiver}")`,
  ].join("\n");
};

test("every opposed guide pair can be sewn by either carrier arm with measured tip and eye motion", async () => {
  const e = bench();
  let count = 0;
  for (const driver of ["left", "right"]) {
    for (const from of Object.keys(SITES)) {
      for (const to of Object.keys(SITES).filter(s => s[0] !== from[0])) {
        e.reset({ holder: driver });
        const s = await e.run(source(from, to, driver) + `\nfinish("${driver}")`);
        assert.equal(s.status, "complete", `${driver} ${from} → ${to}: ${s.error}`);
        const strand = s.strands[0], pass = strand.passes[0];
        assert.deepEqual(strand.sites, [from, to]);
        assert.equal(pass.captured && pass.drawn && strand.finished, true);
        assert.equal(s.holder, driver);
        assert.equal(s.arms[driver].site, to);
        for (const path of [pass.trace, pass.threadTrace]) {
          assert.ok(path.length > 20);
          near(path[0], SITES[from]);
          near(path.at(-1), SITES[to]);
          assert.ok(path.some(p => Math.abs(p[0]) < 0.0007 && p[2] < PAD.height - 0.002));
        }
        near(strand.clip, SITES[from]);
        near(strand.closure[0], SITES[to]);
        near(strand.closure.at(-1), SITES[from]);
        assert.ok(strand.closure.some(p => Math.abs(p[0]) < 0.001 && p[2] > PAD.height + 0.001));
        count++;
      }
    }
  }
  assert.equal(count, 36);
});

test("a catch needs the exposed shuttle and a physically aligned open opposite jaw", async () => {
  const e = bench();
  for (const command of ['draw("right")', 'catch_shuttle("right")', 'move("right","catch")',
    'drive("left","B1")', 'move("left","A1")\ndrive("left","A2")']) {
    e.reset();
    const result = await e.run(command);
    assert.equal(result.status, "blocked");
    assert.equal(result.strands.length, 0);
    assert.equal(result.passage, null);
  }
  e.reset();
  await e.run('move("left","A1")\ndrive("left")');
  assert.equal(e.state.passage.stage, "emerged");
  const exposed = structuredClone(e.state.shuttle);
  for (const wrong of ['catch_shuttle("left")', 'catch_shuttle("right")', 'draw("right")',
    'move("left","home")', 'finish("left")']) {
    const s = await e.run(wrong);
    assert.equal(s.status, "blocked");
    assert.equal(s.passage.stage, "emerged");
    assert.equal(s.strands.length, 0);
    assert.deepEqual(s.shuttle, exposed);
  }
  await e.run('move("right","catch")\ncatch_shuttle("right")');
  assert.equal(e.state.holder, "right");
  assert.equal(e.state.passage.stage, "captured");
  near(e.state.arms.right.position, e.state.shuttle.tip);
  assert.deepEqual(e.state.strands, []);
  const result = await e.run('draw("right")\nfinish("left")');
  assert.equal(result.status, "complete", result.error);
  assert.deepEqual(result.events.filter(ev => ["pierce","emerge","capture","draw"].includes(ev.type))
    .map(ev => ev.type), ["pierce","emerge","capture","draw"]);
});

test("the curved tool stays rigid and attached to the moving CAD tool centre; both jaws close before release", async () => {
  const wristAngles = [], owners = [];
  let doubleGrips = 0, driveFrames = 0, drawFrames = 0;
  let lastRolls = null;
  const e = bench({speed: 1, onChange(s) {
    const sh = s.shuttle, arm = s.arms[s.holder];
    const currentRolls = [s.arms.left.wristRoll, s.arms.right.wristRoll];
    if (lastRolls) currentRolls.forEach((v,i) => assert.ok(Math.abs(v-lastRolls[i]) <= 0.080001));
    lastRolls = currentRolls;
    near(arm.position, sh[sh.heldAt], 1e-8);
    near(solveArm(s.holder, arm.position, arm.pitchDegrees).points.tip, arm.position);
    assert.ok(Math.abs(gap(sh.eye,sh.tip)-CHORD) < 1e-8);
    assert.ok(arm.wristRoll >= -2.74385 && arm.wristRoll <= 2.84121);
    if (s.passage?.stage === "driving") {
      wristAngles.push(arm.wristRoll);
      driveFrames++;
    }
    if (s.passage?.stage === "drawing" && s.passage.eyeBelow) drawFrames++;
    if (s.arms.left.jawAmount < 1e-8 && s.arms.right.jawAmount < 1e-8) {
      doubleGrips++;
      const tips = [s.arms.left.position, s.arms.right.position];
      assert.ok(tips.some(p => gap(p, sh.eye) < 0.0001));
      assert.ok(tips.some(p => gap(p, sh.tip) < 0.0001));
    }
    if (owners.at(-1) !== s.holder) owners.push(s.holder);
  }});
  await e.run(source("A2","B1"));
  assert.equal(e.state.status, "complete", e.state.error);
  assert.deepEqual(owners, ["left","right","left"]);
  assert.ok(doubleGrips >= 2);
  assert.ok(driveFrames > 10 && drawFrames > 10);
  assert.ok(Math.max(...wristAngles)-Math.min(...wristAngles) > 0.01);
});

test("a free shuttle stops at the pad even when the driving jaw clears its edge", async () => {
  const e = bench();
  const s = await e.run('move_to("left",-82,0,14)');
  assert.equal(s.status, "blocked");
  assert.match(s.error, /Pad obstruction/);
  for (const [x,y,z] of s.shuttle.points)
    if (Math.abs(x) <= PAD.halfWidth && Math.abs(y) <= PAD.halfDepth)
      assert.ok(z >= PAD.height - 0.00005);
  assert.equal(s.passage, null);
  e.reset();
  assert.equal((await e.run(source("A2","B2"))).status, "complete");
});

test("interruption cannot leave a drawn stitch or write through a reset", async () => {
  for (const operation of ["stop","reset"]) {
    for (const stage of ["driving","drawing","returning"]) {
      let hit = false;
      const e = bench({speed: 1, onChange(s) {
        if (!hit && s.passage?.stage === stage) {
          hit = true;
          e[operation]();
        }
      }});
      const s = await e.run(source("A2","B3"));
      assert.ok(hit);
      assert.equal(s.status, operation === "stop" ? "stopped" : "idle");
      assert.deepEqual(s.strands, []);
      assert.ok(!s.events.some(ev => ev.type === "draw" || ev.type === "complete"));
      if (operation === "stop") {
        assert.equal(s.passage.stage, "interrupted");
        assert.match((await e.run('draw("right")')).error, /Reset the pad/);
        e.reset();
      }
      assert.equal((await e.run(source("A2","B3"))).status, "complete");
    }
  }
  const e = bench({onEvent(ev) { if (ev.type === "pierce") e.reset(); }});
  const reset = await e.run(source("A1","B1"));
  assert.equal(reset.status, "idle");
  assert.deepEqual(reset.events, []);
  assert.equal(reset.passage, null);
});

test("saved anchor pairs use the same pass and eye geometry as explicit commands", async () => {
  const e = bench();
  let s = await e.run('move_to("left",-34,0,63)\nanchor("left")');
  assert.deepEqual(s.strands[0].sites, ["A2"]);
  assert.deepEqual(s.strands[0].passes, []);
  assert.equal((await e.run('finish("left")')).status, "blocked");
  s = await e.run('move("left","B3")\nanchor("left")\nfinish("left")');
  assert.equal(s.status, "complete", s.error);
  const actual = structuredClone(s.strands[0].passes[0]);
  e.reset();
  const manual = (await e.run(source("A2","B3"))).strands[0].passes[0];
  assert.deepEqual(actual.trace, manual.trace);
  assert.deepEqual(actual.threadTrace, manual.threadTrace);
});

test("both legacy numerical handoff registers trigger visible realignment and a measured exchange", async () => {
  for (const giver of ["left","right"]) {
    const receiver = giver === "left" ? "right" : "left";
    let alignedFrames = 0;
    const e = bench({ onChange(s) {
      if (s.phase === "Spacing the jaws for the curved shuttle") alignedFrames++;
    }});
    e.reset({holder:giver});
    const approach = 'with parallel():\n    move_to("left",-14,-3,111)\n    move_to("right",14,-3,111)';
    const exchange = `\ntransfer("${giver}","${receiver}")`;
    const s = await e.run(approach + exchange);
    assert.equal(s.status, "complete", s.error);
    assert.ok(alignedFrames);
    assert.equal(s.holder, receiver);
    assert.deepEqual(s.events.find(ev=>ev.type==="overlap").to, {left:"handoff", right:"handoff"});
    near(s.shuttle.tip, s.arms[receiver].position);
    near(s.shuttle.eye, s.arms[giver].position);
    e.reset({holder:giver});
    assert.equal((await e.run(approach.replace('14,-3,111)', '16,-3,111)') + exchange)).status, "blocked");
  }
});
