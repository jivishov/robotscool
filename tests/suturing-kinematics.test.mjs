// Adapted from Suturing Lab’s source regression suite. A synthetic frame clock advances the real engine.
import assert from 'node:assert/strict'
import { createEngine, POSES, SITES } from '../src/sim/suturing/engine.js'
import { compileSuturingProgram as compileProgram } from '../src/learning/suturing-python.js'
import { solveArm } from '../src/sim/suturing/arm-model.js'

function makeEngine(options = {}) {
  let now = 0
  return createEngine({ frame: async () => (now += 20), speed: 12, ...options })
}
const engine = makeEngine()
const parallel = (left, right) =>
  `with parallel():\n    move("left", "${left}")\n    move("right", "${right}")`

let checkedRoutes = 0
for (const side of ['left', 'right']) {
  for (const from of Object.keys(POSES[side])) {
    for (const to of Object.keys(POSES[side])) {
      engine.reset({holder: side})
      const touch = to in SITES ? `\nanchor("${side}")` : ''
      const state = await engine.run(`move("${side}", "${from}")\nmove("${side}", "${to}")${touch}`)
      assert.equal(state.status, 'complete', `${side} ${from} → ${to}: ${state.error}`)
      assert.equal(state.arms[side].site, to)
      const fit = solveArm(side, state.arms[side].position)
      assert.ok(fit.error < .0001)
      if (touch) assert.deepEqual(state.strands[0].sites, [to])
      checkedRoutes++
    }
  }
}
console.log(`${checkedRoutes} ordered routes accepted across both arms; each named site supports contact and retraction.`)

for (const [source, err] of [
  [parallel('A1', 'A1'), /collision/i],
  ['move_to("left", 500, 0, 80)', /workspace limit/i],
  ['move_to("left", -34, 0, 5)', /pad obstruction/i],
  ['move_to("left", -80, 96, 3)', /tray obstruction/i],
  ['move_to("left", -63, 85, 8)', /pad obstruction/i],
  ['transfer("left", "right")', /handoff/i],
  ['anchor("left")', /marked site/i],
  ['move("right", "B1")\nanchor("right")', /hold the carrier/i],
  ['move("left", "A1")\nanchor("left")\nanchor("left")', /already ends/i],
  ['move("left", "A1")\nanchor("left")\nfinish("left")', /at least two/i],
]) {
  engine.reset()
  const state = await engine.run(source)
  assert.equal(state.status, 'blocked')
  assert.match(state.error, err)
  assert.ok(state.line >= 1)
  assert.ok(!state.events.some(e => e.type === 'complete'))
}
engine.reset()
await engine.run('move_to("left", -34, 0, 63)\nanchor("left")')
assert.deepEqual(engine.state.strands[0].sites, ['A2'])
console.log('Ten physical, ownership, workspace and contact fault cases blocked, including tray and jaw clearance; numeric placement produces the same A2 anchor.')

for (const pair of [['A1', 'A3'], ['B3', 'B1']]) {
  engine.reset()
  assert.equal((await engine.run(parallel(...pair))).status, 'complete')
}
engine.reset()
const crossing = await engine.run(parallel('A1','A3') + '\n' + parallel('B3','B1'))
assert.equal(crossing.status, 'blocked')
assert.match(crossing.error, /collision/i)
assert.equal(crossing.line, 4)
assert.ok(crossing.arms.left.position[0] > SITES.A1[0] && crossing.arms.left.position[0] < 0)
assert.ok(crossing.arms.left.position[1] < crossing.arms.right.position[1])
console.log('A diagonal swap between two separately reachable pose pairs halted mid-sweep before the tips crossed.')

let previousPositions
let movingTogether = 0
const timed = makeEngine({speed: 1, onChange(s) {
  const a = s.arms
  const current = [a.left.position[0], a.right.position[0]]
  if (a.left.moving && a.right.moving && previousPositions &&
      current.every((value, i) => Math.abs(value - previousPositions[i]) > .000001)) movingTogether++
  previousPositions = current
}})
await timed.run(parallel('handoff', 'handoff')+'\ntransfer("left", "right")')
assert.ok(movingTogether > 2)
assert.equal(timed.state.holder, 'right')
assert.equal(timed.state.arms.left.jaw, 'open')
assert.equal(timed.state.arms.right.jaw, 'closed')
assert.ok(timed.state.events.find(e => e.type === 'overlap').ticks >= movingTogether)
assert.ok(timed.state.events.find(e => e.type === 'transfer'))
console.log(`Measured simultaneous tip displacement in ${movingTogether} frames and a completed ownership exchange.`)

for (const operation of ['stop', 'reset']) {
  let interrupted = false
  const interruptedEngine = makeEngine({speed: 1, onChange(state) {
    if (!interrupted && state.phase === 'Touching A1' && Math.abs(state.arms.left.position[2] - SITES.A1[2]) < 1e-8) {
      interrupted = true
      interruptedEngine[operation]()
    }
  }})
  const state = await interruptedEngine.run('move("left", "A1")\nanchor("left")')
  assert.ok(interrupted)
  assert.equal(state.status, operation === 'stop' ? 'stopped' : 'idle')
  assert.deepEqual(state.strands, [])
  assert.ok(!state.events.some(e => ['anchor', 'complete'].includes(e.type)))
}
for (const phase of ['Closing receiving gripper', 'Opening giving gripper']) {
  let interrupted = false
  const interruptedEngine = makeEngine({speed: 1, onChange(state) {
    if (!interrupted && state.phase === phase) { interrupted = true; interruptedEngine.stop() }
  }})
  const state = await interruptedEngine.run(parallel('handoff', 'handoff')+'\ntransfer("left","right")')
  assert.equal(state.status, 'stopped')
  for (const [side, arm] of Object.entries(state.arms)) {
    assert.equal(arm.jaw, side === state.holder ? 'closed' : 'open')
    assert.equal(arm.jawAmount, side === state.holder ? 0 : 1)
  }
  assert.ok(!state.events.some(e => ['transfer', 'complete'].includes(e.type)))
}
console.log('Stop and reset on the contact frame leave no stale anchor or completion; canceling either handoff phase preserves single ownership.')

for (const code of [
  'import os', 'while True:\n pass', 'window.location', 'fetch("x")',
  'move("left","ready")\nwindow.location', '__import__("js")', 'x=[1,2]\na=x[1]',
  parallel('ready','home').replace('"right"','"left"'),
  'for a in [1,2,3,4,5,6,7,8]:\n for b in [1,2,3,4,5,6,7,8]:\n  for c in [1,2,3,4,5,6,7,8]:\n   move("left","home")',
]) assert.throws(() => compileProgram(code))
console.log('Nine unsupported programs rejected during parsing or bounded expansion.')
