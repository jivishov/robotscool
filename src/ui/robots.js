import { tr } from '../i18n/index.js'
import { ROBOTS, robotChoices, pairedTask, singleWithClamp } from '../robots.js'
import { icon } from './icons.js'
import './robots.css'

// Silhouettes show how the two grippers and the number of arms differ.
function badge(model) {
  if (model === 'dual-openarm') {
    const arm = color => `<path d="M40 18 26 17 13 28 22 37" stroke-width="10"/>
      <path d="M40 18 26 17 13 28 22 37" stroke="#55626b" stroke-width="6"/>
      <circle cx="26" cy="17" r="5" fill="#47545d"/>
      <circle cx="13" cy="28" r="4" fill="#bcc8cb"/>
      <circle cx="22" cy="37" r="4" fill="${color}"/>
      <path d="M22 41v5l4 2m-3-8 6 1 2 4"/>`
    return `<svg viewBox="0 0 92 60" aria-hidden="true">
      <path d="M3 53h86" stroke="#9ebac0" stroke-width="2"/>
      <g fill="#35444d" stroke="#1b3447" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.2">
        <path d="M42 13h8v37h-8z"/><path fill="#bcc8cb" d="M35 52v-3l7-4h8l7 4v3z"/>
        <g fill="none">${arm('#ff9360')}<g transform="translate(92 0) scale(-1 1)">${arm('#50cabc')}</g></g>
        <rect x="37" y="12" width="18" height="14" rx="4"/>
        <rect x="36" y="5" width="20" height="6" rx="2"/>
        <path d="M40 8h1m10 0h1" stroke="#acf4f0"/>
      </g></svg>`
  }
  const so = model.endsWith('so101'), pair = model.startsWith('dual')
  const shell = so ? '#f58448' : '#fffdf4'
  const mechanism = so
    ? '<path d="M12 44 9 22 26 9 42 21" stroke-width="10"/><path d="M12 44 9 22 26 9 42 21" stroke-width="6" stroke="' + shell + '"/><rect x="6" y="17" width="8" height="10" rx="1" fill="#ffae67"/><rect x="22" y="6" width="9" height="8" rx="1" fill="#ffae67"/><path d="M39 21v12h4M39 23l8 4 1 4" stroke-width="3"/>'
    : '<path d="M13 42 17 15Q18 8 28 12L44 20" stroke-width="13"/><path d="M13 42 17 15Q18 8 28 12L44 20" stroke-width="9" stroke="' + shell + '"/><circle cx="14" cy="37" r="5" fill="#53c8bb"/><circle cx="21" cy="13" r="5" fill="#f59246"/><path d="M43 20v7m-5 9-2-4v-5h14v5l-2 4" stroke-width="3"/><path d="M40 23h6" stroke="#ffb839" stroke-width="3"/>'
  const base = so
    ? '<path fill="' + shell + '" d="M3 50v-3h2v-8h13v8h5v3Z"/><path d="M9 43h5"/>'
    : '<path fill="#476c80" d="M2 50v-5l5-4h12l5 4v5Z"/><path d="M7 46h12" stroke="#c5e8e8"/>'
  const arm = '<g fill="none" stroke="#1b3447" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.2">' +
    mechanism + base + '</g>'
  return '<svg viewBox="0 0 92 60" aria-hidden="true"><path d="M3 53h86" stroke="#9ebac0" stroke-width="2"/>' +
    (pair ? '<g transform="translate(0 12) scale(.8)">' + arm + '</g><g transform="translate(92 12) scale(-.8 .8)">' + arm + '</g>' :
      '<g transform="translate(17 2)">' + arm + '</g>') + '</svg>'
}

export const robotDialog = '<dialog class="robot-dialog" aria-labelledby="robot-heading">' +
  `<div class="series-dialog-head"><h2 id="robot-heading">${tr('Choose your robot')}</h2><button type="button" class="icon-button" data-close-robot aria-label="${tr('Close robot choices')}">` + icon('close', 18) + '</button></div>' +
  '<div class="robot-content"><p data-robot-brief></p><div data-robot-choices></div>' +
  `<label><input type="checkbox" data-robot-default> ${tr('Use this choice for new missions in this series')}</label>` +
  `<p class="robot-note">${tr('Switching restarts this attempt. Your code, blocks and completed missions stay saved.')}</p></div></dialog>`

export function mountRobotChoice(root, onRobot) {
  const q = s => root.querySelector(s)
  const dialog = q('.robot-dialog'), launch = q('[data-action=robot]')
  const remember = q('[data-robot-default]')
  let key
  launch.onclick = () => {
    remember.checked = false
    dialog.showModal()
    dialog.querySelector('[aria-pressed=true]').focus({preventScroll:true})
  }
  q('[data-close-robot]').onclick = () => dialog.close()
  dialog.addEventListener('click', event => {
    const choice = event.target.closest('[data-robot-choice]')
    if (!choice) return
    dialog.close()
    onRobot(choice.dataset.robotChoice, remember.checked)
  })
  return function update(state, mission) {
    launch.disabled = !!(state.busy || state.roverBusy)
    const next = [state.seriesId, mission.id, state.robot].join('/')
    if (next === key) return
    key = next
    const choices = robotChoices(state.seriesId, mission)
    const robot = state.robot || choices[0]
    q('[data-action=camera-robot]').hidden = robot !== 'dual-openarm'
    const paired = pairedTask(state.seriesId, mission)
    const clamp = singleWithClamp(state.seriesId, mission, robot)
    root.dataset.robot = robot
    root.toggleAttribute('data-clamp', clamp)
    const label = ROBOTS[robot].label
    q('[data-model-name]').textContent = label
    launch.title = tr('Choose your robot')
    launch.setAttribute('aria-label', tr('Choose your robot, current robot {robot}', {robot:ROBOTS[robot].name}))
    q('[data-robot-brief]').textContent = paired
      ? tr('This task needs two grips. With one arm, control a powered rail clamp with Left and your robot with Right.')
      : tr('Try the same program on either arm. Both use the classroom angles in your command guide.')
    q('[data-robot-choices]').innerHTML = choices.map(id => {
      const entry = ROBOTS[id]
      return '<button type="button" data-robot-choice="' + id + '" aria-pressed="' + (robot === id) + '">' +
        badge(id) + '<span><strong>' + entry.name + '</strong><small>' + entry.description + '</small></span>' +
        '<i>' + icon('check', 15) + '</i></button>'
    }).join('')
    const control = clamp ? tr('Left clamp') : tr('Left arm')
    for (const element of root.querySelectorAll('[data-suture-arm=left] dt,[data-arm-color=left] dt')) element.textContent = control
    const left = q('[data-med-arm=left]')
    left.lastChild.textContent = control
    left.setAttribute('aria-label', clamp ? tr('Use left clamp') : tr('Use left arm'))
    const setup = clamp ? tr('Left controls the rail clamp. Right controls the {robot}.', {robot:label}) + ' ' : ''
    q('[data-robot-info]').textContent = setup + (state.seriesId === 'skills'
      ? tr('The grip follows guided contacts at the two factory stands.')
      : mission.scene?.openarm ? tr('The tools follow guided paths to the targets in this exercise.')
      : state.seriesId === 'suturing' ? tr('The practice fixture checks tool positions and guides the thread.')
      : tr('The classroom simulator uses SO-101 joint and contact measurements. Alternate robots follow these tool positions with their own moving joints.'))
    q('.stage').setAttribute('aria-label', tr(clamp ? '{robot} and a powered clamp simulator' : '{robot} simulator', {robot:label}))
  }
}
