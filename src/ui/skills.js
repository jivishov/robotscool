import { tr } from '../i18n/index.js'
import { SKILLS_HOME } from '../learning/skills.js'
import { icon } from './icons.js'
import './skills.css'

export const skillsDock = `<div class="skill-dock" data-skill-dock hidden>
  <div class="skill-example" data-skill-example>
    <h3>${icon('code', 18)}<span data-code-label>Python</span></h3>
    <div class="skill-lines" data-generated-python aria-label="${tr('Python from your blocks')}"></div>
  </div>
  <div class="skill-tip">
    <h3>${icon('bulb', 17)}<span id="skill-topic" data-skill-topic></span>
      <button type="button" data-tip-toggle aria-labelledby="skill-topic" aria-controls="skill-tutorial" aria-expanded="false">${icon('chevron', 15)}</button>
    </h3>
    <p id="skill-tutorial" data-skill-tutorial></p>
  </div>
</div>`

export const blockControls = `<div data-block-host hidden></div>
  <div data-block-notice role="status" hidden></div>
  <p data-draft-note hidden>${tr('Separate Python draft.')}
    <button type="button" class="feedback-link" data-action="use-blocks">${tr('Use block code')}</button>
  </p>`

export function mountSkills(root, handlers, codeMarkup) {
  const $ = selector => root.querySelector(selector)
  const host = $('[data-block-host]'), notice = $('[data-block-notice]')
  const dock = $('[data-skill-dock]'), example = $('[data-skill-example]')
  const code = $('[data-generated-python]'), tip = $('[data-skill-tutorial]')
  const toggle = $('[data-tip-toggle]'), readout = $('[data-skill-readout]')
  const phone = matchMedia('(max-width: 680px)')
  let session, revision, loading = false, disabled = false, previousCode, current, failed = false
  function placeExample() {
    // Keep the live translation next to the blocks on narrow screens.
    if (phone.matches) {
      host.after(example)
      toggle.before(readout)
    } else {
      dock.prepend(example)
      $('.stage-bottom').prepend(readout)
    }
    tip.hidden = phone.matches && toggle.getAttribute('aria-expanded') !== 'true'
  }
  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', String(tip.hidden))
    tip.hidden = !tip.hidden
  })
  phone.addEventListener('change', placeExample)
  placeExample()
  async function setup(state, mission) {
    const key = revision
    loading = true
    failed = false
    notice.hidden = false
    notice.textContent = tr('Opening blocks…')
    try {
      const { mountBlocks } = await import('./blocks.js')
      if (revision !== key) return
      let initial = true
      session = mountBlocks(host, (source, snapshot, error = '') => {
        if (key !== revision) return
        handlers.onBlocks(source, snapshot, error, initial)
      })
      session.configure(mission, state.blocks)
      initial = false
      disabled = current.busy
      session.setDisabled(disabled)
      session.resize()
    } catch (error) {
      if (revision !== key) return
      failed = true
      console.error(tr('Could not load the block editor.'), error)
    } finally {
      if (revision === key) {
        loading = false
        showNotice()
      }
    }
  }
  function showNotice() {
    const message = failed ? tr('Blocks could not open. Choose Python to continue, or reload to retry.')
      : loading ? tr('Opening blocks…') : current.blockError
    notice.hidden = !message || current.mode !== 'blocks'
    notice.textContent = message || ''
  }
  function update(state, mission, browsing) {
    current = state
    const skills = state.seriesId === 'skills'
    const blocks = skills && state.mode === 'blocks'
    root.toggleAttribute('data-block-mode', blocks)
    dock.hidden = !skills
    host.hidden = !blocks
    example.hidden = !blocks
    $('.editor-wrap').hidden = blocks
    $('[data-mode=blocks]').hidden = !mission.blocks
    $('[data-draft-note]').hidden = !mission.blocks || blocks || !state.hasDraft || state.blockSource === state.code
    $('[data-action=use-blocks]').hidden = !state.blockSource || !!state.blockError
    $('[data-action=use-blocks]').disabled = !!state.busy
    $('[data-mode=sliders]').hidden = skills
    if (skills) $('.segmented').hidden = !mission.blocks
    if (revision !== state.blockRevision) {
      revision = state.blockRevision
      session?.dispose()
      session = null
      host.replaceChildren()
      loading = failed = disabled = false
      previousCode = null
    }
    showNotice()
    if (!skills) return
    $('[data-skill-topic]').textContent = mission.concept
    tip.textContent = mission.tutorial
    const cargo = state.skills?.cargo
    const label = readout
    const pose = state.skills?.pose
    if (cargo) {
      label.textContent = cargo.misplaced ? tr('Crate off target') : cargo.held ? tr('Holding crate')
        : (tr('Delivered') + '  ') + cargo.delivered + ' / ' + mission.scene.crates
    } else if (pose) {
      const joint = ['turn', 'shoulder', 'elbow', 'gripper', 'shoulder', 'wrist', 'turn'][state.missionIndex]
      const angle = pose[joint]
      if (state.missionIndex === 0) {
        const home = Object.entries(SKILLS_HOME).every(([name, degrees]) => pose[name] === degrees)
        label.textContent = home ? tr('Home pose') : state.skills.trace.length ? tr('Away from home') : tr('Starting pose')
      } else if (joint === 'gripper') {
        label.textContent = angle === 0 ? tr('Gripper closed') : angle === 30 ? tr('Gripper open') : tr('Gripper half open')
      } else label.textContent = tr(joint[0].toUpperCase() + joint.slice(1)) + '  ' + angle + '°'
    } else label.textContent = ''
    if (blocks) {
      if (!browsing && !session && !loading && !failed) setup(state, mission)
      if (session && !loading && disabled !== state.busy) {
        disabled = state.busy
        session.setDisabled(disabled)
      }
      const source = state.blockSource || (state.missionIndex === 0 ? tr('# Tap Home to see code') : tr('# Add a block to see code'))
      const key = source + '/' + state.activeLine
      if (key !== previousCode) {
        previousCode = key
        session?.highlight(state.activeLine)
        code.innerHTML = codeMarkup(source)
        const line = code.children[state.activeLine - 1]
        if (line) {
          line.dataset.current = 'true'
          code.scrollTop = Math.max(0, line.offsetTop - code.offsetTop - code.clientHeight / 2)
        } else code.scrollTop = 0
      }
    }
  }
  return {update, resize() { if (!host.hidden) session?.resize() }}
}
