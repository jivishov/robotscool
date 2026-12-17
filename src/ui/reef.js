import { tr } from '../i18n/index.js'
import { displayReading, surveyFor } from '../sim/reef/sites.js'
import { complete } from '../sim/reef/model.js'
import { icon } from './icons.js'
import './reef.css'

const ping = '<svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="16" cy="16" r="14"/><circle cx="16" cy="16" r="9" opacity=".6"/><path d="M16 2v28M2 16h28" opacity=".5"/><path d="M16 16 27 7a14 14 0 0 1 3 9Z" fill="currentColor" stroke="none" opacity=".6"/><circle cx="11" cy="12" r="2.3" fill="currentColor" stroke="none"/></svg>'

export const reefDock = `<section class="survey" data-reef-dock aria-label="${tr('Survey instruments')}" hidden>` +
  '<div class="instrument-title">'+ping+'<div><strong data-reef-title></strong><small data-reef-rule></small></div></div>' +
  '<dl data-reef-sensors aria-live="polite" aria-atomic="true"></dl>' +
  `<button type="button" data-reef-swap title="${tr('Change the readings and keep your program')}">`+icon('reset',15)+'<span></span></button></section>'

export function mountSurvey(root,handlers) {
  const $ = s=>root.querySelector(s)
  const dock=$('[data-reef-dock]'), sensors=$('[data-reef-sensors]'), swap=$('[data-reef-swap]')
  swap.onclick=()=>handlers.onSuturing('survey')
  sensors.addEventListener('click',event=>{
    const button=event.target.closest('[data-locate-sensor]')
    if (!button || button.disabled) return
    const show=button.getAttribute('aria-pressed')!=='true'
    for (const item of sensors.querySelectorAll('button')) item.setAttribute('aria-pressed',String(show && item===button))
    handlers.onLocateSensor(show ? button.dataset.locateSensor : null)
  })
  let key
  return function update(state,lesson) {
    dock.hidden=state.seriesId!=='reef'
    if (dock.hidden) { key=null; return }
    const mission=surveyFor(lesson.id)
    const cell=state.openarm?.mission.id===lesson.id ? state.openarm : null
    const variant=cell?.variant ?? 0
    swap.disabled=state.busy || !state.ready
    const next=[lesson.id,state.robot,variant,swap.disabled,cell?.logCount,cell && complete(cell),JSON.stringify(cell?.log)].join('/')
    if (key===next) return
    key=next
    dock.dataset.complete=String(!!cell && complete(cell))
    $('[data-reef-title]').textContent=(tr('Survey') + ' ')+(variant?'B':'A')+' · '+mission.measure
    $('[data-reef-rule]').textContent=mission.rule
    swap.querySelector('span').textContent=tr('Try survey {variant}', {variant:variant?'A':'B'})
    sensors.innerHTML=Object.keys(mission.sensors).map(site=>{
      const measured=cell && Object.hasOwn(cell.log,site)
      // Keep the exact name used in read("…") alongside the translated label.
      const name = tr(site) === site ? site : tr(site) + ' (' + site + ')'
      return '<div data-reef-sensor="'+site+'" data-measured="'+!!measured+'" data-recent="'+(site===cell?.focus)+'">' +
        '<dt><button type="button" data-locate-sensor="'+site+'" title="'+tr('Locate {site}', {site:name})+'" aria-pressed="false" '+
        (swap.disabled?'disabled ':'')+'aria-label="'+tr('Locate {site} on the deck', {site:name})+'">'+tr(site)+'</button></dt>'+
        '<dd>'+(measured?displayReading(cell,site):'—')+'</dd></div>'
    }).join('')
  }
}
