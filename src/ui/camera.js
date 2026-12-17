import { tr } from '../i18n/index.js'
import { icon } from './icons.js'
import './camera.css'

const presets = [
  ['home', 'focus', tr('Overview'), tr('Overview · Reset camera')],
  ['rover', 'rover', 'Rover', tr('Rover view')],
  ['arm', 'arm', tr('Arm'), tr('Arm view')],
  ['top', 'top', tr('Top'), tr('Top view')],
  ['side', 'side', tr('Side'), tr('Side view')],
  ['pad', 'magnify', tr('Close-up'), tr('Close-up')],
  ['robot', 'pair', tr('Full robot'), tr('Full robot')],
]

export const cameraTools = `<div class="camera-tools" role="group" aria-label="${tr('Camera controls')}">
  ${presets.map(([id, symbol, text, label]) =>
    '<button type="button" data-action="camera-' + id + '" aria-label="' + label +
    '" aria-pressed="false" ' + (id === 'home' || id === 'top' ? '' : 'hidden') + '>' +
    icon(symbol, 17) + '<span>' + text + '</span></button>').join('')}
  <button type="button" data-action="expand" aria-label="${tr('Expand simulator')}" aria-pressed="false">${icon('expand', 17)}</button>
</div>`

// Watch the renderer, not just button clicks. Switching rigs can replace the
// canvas asynchronously, and keyboard resets and free orbit bypass the buttons.
export function mountCamera(root, viewport) {
  const buttons = [...root.querySelectorAll('.camera-tools [data-action^="camera-"]')]
  const aliases = {orbit:'home', detail:'pad', close:'pad'}
  const update = () => {
    const canvas = viewport.querySelector('canvas:not([hidden])')
    const mode = canvas?.dataset.view || 'home'
    const active = canvas?.hasAttribute('data-adjusted') ? null : 'camera-' + (aliases[mode] || mode)
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.action === active))
    }
  }
  new MutationObserver(update).observe(viewport, {
    subtree: true, childList: true, attributeFilter: ['data-view', 'data-adjusted'],
  })
  update()
}
