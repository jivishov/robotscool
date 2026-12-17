import { locale, tr } from '../i18n/index.js'
import { icon } from './icons.js'
import './guide.css'

const armSketch = `<svg class="guide-sketch" viewBox="0 0 172 80" fill="none"
    stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <g opacity=".46" stroke-dasharray="2 5">
    <path d="M14 66a51 51 0 0 1 102 0m-90 0a39 39 0 0 1 78 0"/>
    <path d="M132 25h19v41H9"/>
  </g>
  <g stroke-width="1.8">
    <path d="M43 66h42l-3-5H46Zm10-5 3-11h16l3 11M57 43 46 23m9-4 11 21m-9-25 39 4m-39 5 39 3m8 2 12 8"/>
    <circle cx="64" cy="46" r="7"/><circle cx="51" cy="19" r="7"/><circle cx="101" cy="24" r="6"/>
    <path d="m106 21 15 10-5 6-3-2m6 0v5m-6 11-3-6 4-5h10l4 5-3 6"/>
  </g>
  <g stroke="var(--orange)" stroke-width="1.6">
    <path d="m111 53 8-4 8 4v9l-8 4-8-4Zm0 0 8 4 8-4m-8 4v9"/>
    <circle cx="64" cy="46" r="2"/><circle cx="51" cy="19" r="2"/><circle cx="101" cy="24" r="1.5"/>
  </g>
</svg>`

export function fieldGuide() {
  return `<dialog class="guide-dialog" aria-labelledby="guide-title">
    <header class="guide-banner">
      <div class="guide-book">${icon('guide', 25)}</div>
      <div class="guide-heading">
        <h2 id="guide-title">${tr('Field guide')}</h2>
        <p data-guide-course></p>
      </div>
      ${armSketch}
      <button type="button" data-action="close-guide" aria-label="${tr('Close field guide')}">${icon('close', 21)}</button>
    </header>
    <div class="guide-content" id="guide-content" role="region" aria-labelledby="guide-title">
      <div class="guide-columns">
        <div class="guide-notes">
          <section>
            <h3>${icon('bench', 19)}${tr('Working at the bench')}</h3>
            <p data-guide-intro></p>
            <p data-robot-info></p>
          </section>
          <section>
            <h3>${icon('orbit', 19)}${tr('Inspect the robot')}</h3>
            <p>${tr('Drag to orbit. Scroll or pinch to zoom. Select Overview to return to the starting view. With the simulator focused, use the arrow keys to orbit, + and − to zoom, and Home to reset the camera.')}</p>
            <p data-reef-notebook hidden><a href="./reef-notebook.html${locale === 'az' ? '?lang=az' : ''}" target="_blank" rel="noopener">${tr('Open the Reef Rescue field notebook')} ${icon('arrow', 15)}</a><br>${tr('Record both surveys, then print or save your results as a PDF.')}</p>
          </section>
        </div>
        <section class="guide-commands">
          <h3>${icon('code', 19)}${tr('Python commands')}</h3>
          <div data-guide-reference></div>
        </section>
        <section class="guide-keys">
          <h3>${icon('keyboard', 19)}${tr('Keyboard controls')}</h3>
          <dl class="shortcuts">
            <div><dt><kbd>Tab</kbd></dt><dd>${tr('Move between controls')}</dd></div>
            <div><dt data-guide-key><kbd>←</kbd> <kbd>→</kbd></dt><dd data-guide-key-action>${tr('Adjust a focused slider by one degree')}</dd></div>
            <div><dt><kbd>Ctrl / ⌘</kbd> + <kbd>Enter</kbd></dt><dd>${tr('Run the code in the editor')}</dd></div>
            <div><dt><kbd>Esc</kbd></dt><dd>${tr('Close the guide or return from an expanded view')}</dd></div>
          </dl>
          <p data-rover-shortcuts hidden>${tr('For long drives choose a 30 cm step, then switch to 10 cm to approach the marker. With a rover button focused, use ↑ or ↓ to drive one step, ← or → to steer 15°, and P to stop and park.')}</p>
          <details class="mission-science" data-mission-science hidden>
            <summary>${tr('About the Mars story')}</summary>
            <p>${tr('Kite, Pip and Ember Station are part of this fictional expedition. Your Houston team rehearses the rover\'s sample run with a simulated arm under Mars gravity.')}</p>
            <p>${tr('Curiosity surface images courtesy NASA/JPL-Caltech. Panoramas by MarsScapes.')}</p>
          </details>
        </section>
      </div>
    </div>
    <footer class="guide-footer">
      ${icon('save', 16)}<span data-save-label>${tr('Progress saved on this device')}</span>
      <div class="guide-scroll" hidden>
        <button type="button" aria-controls="guide-content" aria-label="${tr('Scroll up')}" title="${tr('Scroll up')}">${icon('chevron')}</button>
        <button type="button" aria-controls="guide-content" aria-label="${tr('Scroll down')}" title="${tr('Scroll down')}">${icon('chevron')}</button>
      </div>
    </footer>
  </dialog>`
}

export function mountGuide(dialog) {
  const content = dialog.querySelector('.guide-content')
  const controls = dialog.querySelector('.guide-scroll')
  const [up, down] = controls.querySelectorAll('button')

  function syncScroll() {
    if (!dialog.open) return
    const limit = content.scrollHeight - content.clientHeight
    controls.hidden = limit <= 1
    content.tabIndex = controls.hidden ? -1 : 0
    up.disabled = content.scrollTop <= 1
    down.disabled = content.scrollTop >= limit - 1
  }

  // Expanding a reference, loading the font or rotating a tablet can change the scroll range.
  const observer = new ResizeObserver(syncScroll)
  observer.observe(content)
  observer.observe(content.firstElementChild)
  content.addEventListener('scroll', syncScroll)
  for (const button of [up, down]) {
    button.addEventListener('click', () => {
      content.scrollBy({ top: (button === up ? -1 : 1) * content.clientHeight * .82 })
    })
  }

  return function openGuide() {
    dialog.showModal()
    content.scrollTo({ top: 0, behavior: 'instant' })
    syncScroll()
  }
}
