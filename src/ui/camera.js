import { icon } from './icons.js'
import './camera.css'

const presets = [
  ['home', 'focus', 'Overview', 'Overview · Reset camera'],
  ['rover', 'rover', 'Rover', 'Rover view'],
  ['arm', 'arm', 'Arm', 'Arm view'],
  ['top', 'top', 'Top', 'Top view'],
  ['side', 'side', 'Side', 'Side view'],
  ['pad', 'magnify', 'Close-up', 'Close-up'],
  ['robot', 'pair', 'Full robot', 'Full robot'],
]

export const cameraTools = `<div class="camera-tools" role="group" aria-label="Camera controls">
  ${presets.map(([id, symbol, text, label]) =>
    '<button type="button" data-action="camera-' + id + '" aria-label="' + label +
    '" aria-pressed="false" ' + (id === 'home' || id === 'top' ? '' : 'hidden') + '>' +
    icon(symbol, 17) + '<span>' + text + '</span></button>').join('')}
  <button type="button" data-action="expand" aria-label="Expand simulator" aria-pressed="false">${icon('expand', 17)}</button>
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
