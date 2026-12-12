import {icon} from './icons.js'

const sides = ['left', 'right']
const names = {left:'Left', right:'Right', HOME:'Home', PICKUP:'Pickup', EXCHANGE:'Exchange', OUTPUT:'Output'}
const supported = {left:['HOME','PICKUP','EXCHANGE'], right:['HOME','EXCHANGE','OUTPUT']}

export const medicalReadouts = `<section class="medical-readouts" data-med-readouts aria-label="Measured arm and practice block positions" hidden>
  <div class="medical-arms">${sides.map(side => `<div class="medical-gauge" data-arm-color="${side}">
    <span class="medical-gauge-icon">${icon('arm',22)}</span><dl><dt>${names[side]} arm</dt>
    <dd><b data-med-waypoint="${side}">—</b><span data-med-grip="${side}">—</span></dd></dl></div>`).join('')}</div>
  <div class="medical-sensors"><dl><dt>Practice block</dt><dd data-med-sample>—</dd></dl>
  <dl><dt>Tip gap</dt><dd data-med-clearance>—</dd></dl>
  <span data-med-status role="status">Starting</span></div>
</section>`

export const medicalControls = `<div class="medical-manual" data-med-manual hidden>
  <div class="medical-arm-choices" role="group" aria-label="Choose arm">${sides.map(side => `<button type="button" data-med-arm="${side}" data-arm-color="${side}" aria-label="Use ${side} arm" aria-pressed="${side === 'left'}">${icon('arm',17)}${names[side]} arm</button>`).join('')}</div>
  <div class="medical-control-row"><span id="med-move-label">Move to</span><div role="group" aria-labelledby="med-move-label">${['HOME','PICKUP','EXCHANGE','OUTPUT'].map(target => `<button type="button" data-med-target="${target}">${names[target]}</button>`).join('')}</div></div>
  <div class="medical-control-row"><span id="med-grip-label">Gripper</span><div role="group" aria-labelledby="med-grip-label"><button type="button" data-med-action="open">Open</button><button type="button" data-med-action="close">Close</button></div></div>
</div>`

function updateText(element, value) {
  if (element.textContent !== value) element.textContent = value
}

export function mountMedical(root, command) {
  const q = selector => root.querySelector(selector)
  const pane = q('[data-med-manual]'), readouts = q('[data-med-readouts]')
  const select = Array.from(pane.querySelectorAll('[data-med-arm]'))
  const moves = Array.from(pane.querySelectorAll('[data-med-target]'))
  const grips = Array.from(pane.querySelectorAll('[data-med-action]'))
  const gauges = sides.map(side => ({
    side, pose:q('[data-med-waypoint="' + side + '"]'), grip:q('[data-med-grip="' + side + '"]'),
  }))
  const block = q('[data-med-sample]'), gap = q('[data-med-clearance]'), status = q('[data-med-status]')
  let selected = 'left', enabled, clamp
  function choose(side) {
    selected = side
    for (const button of select) button.setAttribute('aria-pressed', String(button.dataset.medArm === side))
    for (const button of moves) {
      const target = button.dataset.medTarget
      button.hidden = !supported[side].includes(target)
      const tool = side === 'left' && clamp ? 'clamp' : 'arm'
      button.setAttribute('aria-label', 'Move ' + side + ' ' + tool + ' to ' + names[target])
    }
    for (const button of grips) button.setAttribute('aria-label',
      (button.dataset.medAction === 'open' ? 'Open ' : 'Close ') + side + ' gripper')
  }
  pane.addEventListener('click', event => {
    const button = event.target.closest('button')
    if (!button) return
    if (button.dataset.medArm) {choose(button.dataset.medArm); return}
    if (!enabled || button.hidden) return
    if (button.dataset.medTarget) command?.(selected, 'move', button.dataset.medTarget)
    else if (button.dataset.medAction) command?.(selected, button.dataset.medAction)
  })
  return {
    choose,
    show(active, manual) {
      if (active && clamp !== root.hasAttribute('data-clamp')) {
        clamp = root.hasAttribute('data-clamp')
        choose(selected)
      }
      readouts.hidden = !active
      pane.hidden = !active || !manual
    },
    update(medical, ready, busy) {
      const canAct = !!medical?.arms && ready && !busy && !medical.impact
      if (enabled !== canAct) {
        enabled = canAct
        for (const button of [...moves,...grips]) button.setAttribute('aria-disabled', String(!enabled))
      }
      for (const {side, pose, grip} of gauges) {
        const arm = medical?.arms?.[side]
        const waypoint = arm?.waypoint || (arm ? medical.impact ? 'STOPPED' : 'MOVING' : '')
        updateText(pose, names[waypoint] || (waypoint === 'STOPPED' ? 'Stopped' : arm ? 'Moving' : '—'))
        pose.dataset.value = waypoint
        const angle = arm?.joints?.gripper
        const grasp = arm?.grip ? 'Holding' : !Number.isFinite(angle) ? '—' : angle > 45 ? 'Open' : angle < 0 ? 'Closed' : 'Partly open'
        updateText(grip, grasp)
        grip.dataset.value = grasp.toLowerCase()
      }
      const sample = medical?.sample
      const location = sample?.heldBy?.toUpperCase() || sample?.support || (sample ? 'FREE' : '')
      const locationNames = {LEFT:'Held by left', RIGHT:'Held by right', PICKUP:'At pickup', EXCHANGE:'In cradle', OUTPUT:'At output', FREE:'Between pads'}
      updateText(block, locationNames[location] || '—')
      block.dataset.value = location
      updateText(gap, Number.isFinite(medical?.clearance) ? (medical.clearance * 100).toFixed(1) + ' cm' : '—')
      const stopped = !!medical?.impact
      const atCradle = sides.filter(side => medical?.arms?.[side]?.inExchange)
      let condition = 'Clear'
      if (!medical) condition = 'Starting'
      else if (stopped) condition = 'Safety stop'
      else if (atCradle.length === 2) condition = 'Both near cradle'
      else if (atCradle.length === 1) condition = names[atCradle[0]] + ' at cradle'
      else if (busy) condition = medical.overlapTicks > 0 ? 'Moving together' : 'In motion'
      updateText(status, condition)
      status.dataset.stopped = String(stopped)
    },
  }
}
