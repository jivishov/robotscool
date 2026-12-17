import { clampInstructions } from '../i18n/tools.js'
import { languagePicker, mountLanguage } from './language.js'
import { decimal, locale, tr } from '../i18n/index.js'
import './styles.css'
import './maps.css'
import './suturing.css'
import { skillsDock, blockControls, mountSkills } from './skills.js'
import { icon } from './icons.js'
import { missionPatch } from './patches.js'
import { reefLandscape } from './reef-art.js'
import { skillsLandscape } from './skills-art.js'
import { relayLandscape } from './mars-art.js'
import { medicalLandscape } from './medical-art.js'
import { medicalControls, medicalReadouts, mountMedical } from './medical.js'
import { suturingLandscape } from './suturing-art.js'
import { mountSuturing, sutureDialog, sutureStage } from './suturing.js'
import { reefDock, mountSurvey } from './reef.js'
import { robotDialog, mountRobotChoice } from './robots.js'
import { cameraTools, mountCamera } from './camera.js'
import { pythonEditor, mountEditor } from './editor.js'
import { highlight } from './python.js'
import './lesson.css'
import './workbench-sizes.css'
import mark from './assets/robot-mark.svg'

const html = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[ch]))
const two = (value) => String(value).padStart(2, '0')
const seriesArt = { reef: reefLandscape, skills: skillsLandscape, mars: relayLandscape, medical: medicalLandscape, suturing: suturingLandscape }
const storyOrigins = {
  reef: tr('Beacon Reef · Coastal research station'),
  skills: tr('Toy factory · From blocks to Python'),
  mars: tr('Houston training link · Ember Station'),
  medical: tr('Houston · Robotics teaching lab'),
  suturing: tr('Robotics workcell · Synthetic pad')
}
const kindIcon = { success: 'check', error: 'alert', info: 'info' }

// A plan-view instrument links the lesson title to the measured joint on the bench.
const missionDial = `<svg class="mission-dial" viewBox="0 0 64 64" role="img" aria-label="${tr('Joint position')}" data-dial>
  <rect x="1" y="1" width="62" height="62" rx="15" fill="#235247"/>
  <g stroke="#639485" stroke-width=".8" opacity=".48"><path d="M9 21h46M7 33h50M9 45h46M20 8v47M32 6v51M44 8v47"/></g>
  <g data-bearing-dial><circle cx="32" cy="33" r="20" fill="#2e6152" stroke="#a0c3aa" stroke-dasharray="1 4"/>
    <g data-dial-target><circle cx="32" cy="13" r="5" fill="#295747" stroke="#e2f7a6" stroke-width="2"/><circle cx="32" cy="13" r="1.6" fill="#e2f7a6"/></g>
    <g data-dial-needle><path d="m29 31 2-13q1-4 2 0l2 13-3 4Z" fill="#ff935f" stroke="#573824" stroke-width="1"/>
      <circle cx="32" cy="33" r="5" fill="#ff935f"/><circle cx="32" cy="33" r="2" fill="#355844"/></g>
  </g>
  <g data-gripper-dial hidden stroke-linejoin="round"><path d="M22 48v-9l-6-10 2-12 4-1 1 12 8 10v10Z" fill="#ffa879" stroke="#493e32" stroke-width="1.4"/>
    <g data-dial-finger><path d="m33 40 5-12-1-12 4-1 5 13-6 15Z" fill="#ff9161" stroke="#493e32" stroke-width="1.4"/></g>
    <rect x="20" y="39" width="23" height="10" rx="3" fill="#d8e3ce"/><circle cx="36" cy="41" r="3" fill="#37584b"/>
  </g></svg>`

function codeMarkup(source, activeJoint) {
  return String(source ?? '').split('\n').map((line, index) => {
    const marked = highlight(line)
    const jointName = line.match(/^\s*arm\.([a-z_]+)\(/)?.[1]
    const active = !!activeJoint && jointName === activeJoint
    return '<div class="code-row" data-current="' + active + '"><span class="code-number" aria-hidden="true">' + two(index + 1) + '</span><code>' + (marked || ' ') + '</code></div>'
  }).join('')
}

function assignText(element, value) {
  const next = String(value ?? '')
  if (element.textContent !== next) element.textContent = next
}

const helpCommands = [
  ['arm.base(30)', tr('Turn the base to 30 degrees.')],
  ['angle = 30', tr('Give a number a name you can reuse.')],
  ['arm.base(angle)', tr('Use the number saved in angle.')],
]

const travelCommands = [
  ['rover.turn(15)', tr('Turn left 15°. A negative number turns right.')],
  ['rover.drive(10)', tr('Roll forward 10 cm. A negative number reverses.')],
  ['rover.park()', tr('Stop the wheels. The arm unlocks when the rover is lined up at the stop.')],
]
const drivePad = [
  {id:'left', label:tr('Left'), name:tr('Steer left 15 degrees'), key:'ArrowLeft', icon:'steerLeft', act:'turn', value:15},
  {id:'forward', label:tr('Forward'), name:tr('Drive forward 10 cm'), key:'ArrowUp', icon:'forward', act:'drive', value:10},
  {id:'reverse', label:tr('Reverse'), name:tr('Reverse 10 cm'), key:'ArrowDown', icon:'reverse', act:'drive', value:-10},
  {id:'right', label:tr('Right'), name:tr('Steer right 15 degrees'), key:'ArrowRight', icon:'steerRight', act:'turn', value:-15},
  {id:'park', label:tr('Park'), name:tr('Park rover'), key:'P', icon:'park', act:'park'},
]

const roverDock = `<section class="rover-dock" data-rover-dock aria-label="${tr('Rover controls')}" hidden>
  <div class="rover-dock-inner">
    <div class="rover-instruments">
      <svg class="rover-pointer" viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="20" fill="#403445" stroke="#af8c8c"/>
        <path d="M22 3v4m0 30v4M3 22h4m30 0h4" stroke="#f0d8bf" stroke-width="1.5"/>
        <g data-rover-pointer><path d="m22 8 6 20-6-4-6 4Z" fill="#ffba78" stroke="#2e2431" stroke-width="1.5"/><circle cx="22" cy="22" r="2" fill="#402e43"/></g>
      </svg>
      <div class="rover-destination">
        <div class="rover-destination-line"><b data-rover-target>${tr('Science stop')}</b><span data-rover-phase role="status">${tr('Route')}</span></div>
        <p data-rover-cue>${tr('Drive to the marker and park to use the arm.')}</p>
        <div class="rover-last" data-rover-last hidden><span>${tr('Last move')}</span><code data-rover-command></code></div>
      </div>
      <dl class="rover-telemetry" aria-label="${tr('Rover navigation')}">
        <div><dt>${tr('Range')}</dt><dd data-rover-range>—</dd></div><div><dt>${tr('Heading')}</dt><dd data-rover-heading>—</dd></div>
      </dl>
    </div>
    <div class="rover-hand-controls">
    <label class="rover-step"><span>${tr('Step')}</span><select data-rover-step aria-label="${tr('Drive step size')}"><option value="10">${tr('10 cm')}</option><option value="30">${tr('30 cm')}</option></select>${icon('chevron', 11)}</label>
    <div class="drive-pad" role="group" aria-label="${tr('Rover drive pad')}">${drivePad.map(control =>
      '<button type="button" data-rover="' + control.id + '" aria-label="' + control.name + '" aria-keyshortcuts="' + control.key +
      '" title="' + control.name + ' (' + tr(control.key.replace('Arrow', '')) + ')">' + icon(control.icon, 18) + '<span>' + control.label + '</span></button>'
    ).join('')}</div></div>
  </div>
</section>`

/** The UI owns its DOM. The supplied handlers own simulation, code and mission state. */
export function mountUI(root, handlers = {}) {
  root.innerHTML = `
    <a class="skip" href="#control-desk">${tr('Skip to robot controls')}</a>
    <header class="masthead"><div class="header-inner">
      <button type="button" class="brand" data-action="workspace" aria-label="${tr('RobotScool workbench')}"><img src="${mark}" alt="" width="35" height="35"><span>RobotScool</span></button>
      <nav class="site-nav" aria-label="${tr('Main navigation')}">
        <button type="button" data-action="workspace" class="nav-tab" aria-current="page">${icon('bench', 17)}<span>${tr('Workbench')}</span></button>
        <button type="button" data-action="map" class="nav-tab">${icon('map', 17)}<span>${tr('Mission map')}</span></button>
      </nav>
      <div class="series-progress">
        <button type="button" data-action="series" class="series-trigger" aria-label="${tr('Choose mission series')}" aria-haspopup="dialog">
          <span class="series-trigger-caption">${tr('Series')}</span><strong data-series-current-name>${tr('Field Crew')}</strong>${icon('chevron', 13)}
        </button>
        <div class="course-progress">
          <div class="progress-caption"><span>${tr('Series progress')}</span><b data-progress-label></b></div>
          <div class="segments" role="progressbar" aria-label="${tr('Missions complete')}" aria-valuemin="0" aria-valuenow="0"></div>
        </div>
      </div>
      <button type="button" class="guide-trigger" data-action="guide" aria-label="${tr('Field guide')}">${icon('guide', 17)}<span>${tr('Field guide')}</span></button>
      ${languagePicker}
    </div></header>
    <main class="shell">
      <h1 class="visually-hidden" data-page-title>${tr('Robot workbench')}</h1>
      <div class="workspace" data-workspace>
        <div class="bench-main">
        <section class="stage" aria-label="${tr('Arm simulator')}">
          <div class="scene-window">
          <div class="sim-viewport" data-viewport></div>
          <div class="stage-top">
            <div class="stage-identity"><button type="button" class="model-tag" data-action="robot" aria-haspopup="dialog">${missionDial}<span class="robot-caption">Robot</span><span data-model-name>SO-101</span>${icon('chevron', 13)}</button>
              <div class="grip-status" data-holding role="status" aria-live="polite" hidden>${icon('focus', 14)}<span>${tr('Grip sensor ·')} <b data-held-label></b></span></div>
            </div>
            <div class="sim-status"><i class="status-dot"></i><span data-sim-status>${tr('Starting')}</span></div>
          </div>
          <div class="stage-bottom">
            <div class="skill-readout" data-skill-readout></div>
            <button type="button" class="jump-controls" data-action="to-controls" aria-controls="control-desk"><span data-control-link>${tr('Controls')}</span>${icon('chevron', 15)}</button>
            <div class="orbit-note">${icon('orbit', 16)}<span>${tr('Drag to orbit')} <b>·</b> ${tr('Scroll to zoom')}</span></div>
            ${cameraTools}
          </div>
          <div class="stage-message" data-stage-message role="status"><span class="loader"></span><p data-load-text>${tr('Starting the simulator…')}</p><button type="button" class="light-button" data-action="retry" hidden>${tr('Retry simulator')}</button></div>
          </div>
          ${roverDock}
          ${medicalReadouts}
          ${reefDock}
          ${sutureStage}
          ${skillsDock}
        </section>
        <section class="readouts" data-readouts aria-label="${tr('Measured joint angles')}" hidden>
          <h2>${icon('sliders', 15)} ${tr('Measured angles')}</h2>
          <dl class="readout-list" data-readout-list></dl>
        </section>
        </div>
        <div class="lesson-tools">
        <aside class="mission card" aria-labelledby="mission-title">
          <div class="mission-banner">
            <div class="mission-intro">
              <div class="mission-meta"><span class="eyebrow mission-number"><span data-mission-count></span></span><span class="concept-chip" data-concept></span></div>
              <h2 id="mission-title" tabindex="-1" data-mission-title></h2>
            </div>
            <span class="hero-patch" data-mission-patch></span>
          </div>
          <p class="mission-brief" data-brief></p>
          <section class="goals" aria-label="${tr('Mission goals')}">
            <h3 data-goal-heading>${tr('Mission goals')}</h3><ol data-goal-list></ol>
          </section>
          <div class="mission-actions">
            <button type="button" class="hint-button" data-action="hint">${icon('bulb', 18)}<span data-hint-label>${tr('Get a hint')}</span><span class="hint-counter" data-hint-counter></span>${icon('chevron', 13)}</button>
            <p class="hint-text" data-hint-text hidden></p>
            <div data-feedback role="status" aria-live="polite" hidden><span data-feedback-icon></span><span id="editor-error" data-feedback-text></span>
              <button type="button" data-action="jump-line" class="feedback-link" hidden>${tr('Go to line')}</button>
              <button type="button" data-action="restore-work" class="feedback-link" hidden>${tr('Restore work')}</button></div>
            <button type="button" class="primary-button" data-action="check"><span>${icon('check', 19)}${tr('Check mission')}</span>${icon('arrow', 17)}</button>
            <button type="button" class="primary-button" data-action="next" hidden><span>${icon('check', 19)}<span data-next-label>${tr('Next mission')}</span></span>${icon('arrow', 17)}</button>
          </div>
        </aside>
        <div class="tool-column">
        <section id="control-desk" class="control-desk card" tabindex="-1" aria-labelledby="control-heading">
          <div class="panel-head">
            <h2 class="panel-title" id="control-heading"><span class="panel-symbol" data-control-symbol></span><span data-control-heading>${tr('Joint controls')}</span></h2>
            <div class="segmented" aria-label="${tr('Control mode')}">
              <button type="button" data-mode="blocks" aria-pressed="false" hidden>${tr('Blocks')}</button>
              <button type="button" data-mode="sliders" aria-pressed="true">${tr('Sliders')}</button>
              <button type="button" data-mode="code" aria-pressed="false">Python</button>
            </div>
            <button type="button" class="editor-expand" data-action="expand-editor" aria-label="${tr('Expand editor')}" title="${tr('Expand editor')}" aria-expanded="false" aria-controls="editor-dialog" hidden>${icon('expand', 17)}</button>
          </div>
          <div data-slider-area>
            <div class="joints" data-joint-list></div>
            ${medicalControls}
            <div class="panel-footer">
              <button type="button" class="text-button" data-action="all-joints" aria-expanded="false"><span data-all-joints-label>${tr('All joints')}</span>${icon('chevron', 13)}</button>
              <button type="button" class="text-button reset-trigger" data-action="reset">${icon('reset', 14)}${tr('Reset mission')}</button>
            </div>
          </div>
          <div class="editor-area" data-editor-area hidden>
            ${blockControls}
            ${pythonEditor}
            <div class="panel-footer editor-actions"><button type="button" class="run-button" data-action="run">${icon('run', 15)}<span data-run-label>${tr('Run Python')}</span></button><button type="button" class="run-button suture-stop" data-action="suture-stop" hidden>${icon('stop', 15)}${tr('Stop program')}</button><button type="button" class="text-button reset-trigger" data-action="reset">${icon('reset', 14)}${tr('Reset mission')}</button>
              <label class="stitch-pace" data-stitch-pace hidden><span>${tr('Speed')}</span><select aria-label="${tr('Playback speed')}" title="${tr('Speed of arm playback')}" data-playback-speed><option value="0.5">½×</option><option value="1" selected>1×</option><option value="2">2×</option></select></label>
            </div>
          </div>
        </section>
        <section class="mirror card" aria-label="${tr('Python companion')}">
          <div class="panel-head" data-mirror-heading><h2 id="mirror-heading" class="panel-title">${icon('code', 18)}<span data-side-title>${tr('Python mirror')}</span></h2><div class="mirror-label" data-mirror-label><i></i>${tr('Live')}</div></div>
          <p class="panel-desc" data-side-description>${tr('Your slider moves, written in Python.')}</p>
          <div class="mirror-code" data-mirror-code aria-label="${tr('Python command preview')}"></div>
          <details class="command-guide" data-command-guide hidden>
            <summary><span class="panel-title">${icon('guide', 18)}${tr('Command guide')}</span><span class="guide-count" data-examples-count></span>${icon('chevron', 16)}</summary>
            <div class="command-reference" data-reference></div>
          </details>
        </section>
        <dialog class="editor-dialog" id="editor-dialog" aria-labelledby="editor-mission">
          <div class="editor-context"><h2 id="editor-mission" data-editor-mission></h2><span data-editor-shortcut></span></div>
        </dialog>
        </div>
        </div>
      </div>
      <section class="map-section" data-map hidden aria-label="${tr('Mission map')}">
        <div class="map-sheet">
          <div class="map-series-bar" data-map-series role="group" aria-label="${tr('Mission series')}"></div>
          <div class="map-header">
            <div class="map-story"><span class="story-origin" data-story-origin>${tr('Houston training link · Ember Station')}</span>
              <h2 id="map" tabindex="-1" data-map-title>${tr('Field Crew')}</h2>
              <p data-page-summary>${tr('Follow the route from your first robot hello to a delivery you program yourself.')}</p>
              <p class="series-ending" data-series-ending hidden></p>
              <button type="button" data-action="resume-series" class="map-resume"><span data-resume-text></span>${icon('arrow', 16)}</button>
            </div>
            <div class="story-art" data-map-art></div>
          </div>
          <div class="map-stations">
            <svg class="map-route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M12 24H89Q96 24 96 37V63Q96 76 89 76H12" fill="none" stroke="currentColor" stroke-width="2.3" stroke-dasharray="5 4" vector-effect="non-scaling-stroke"/></svg>
            <ol class="mission-list" data-map-list></ol>
          </div>
        </div>
      </section>
    </main>
    ${sutureDialog}
    ${robotDialog}
    <dialog class="series-dialog" aria-labelledby="series-dialog-title">
      <div class="series-dialog-head"><h2 id="series-dialog-title">${tr('Mission series')}</h2><button type="button" class="icon-button" data-action="close-series" aria-label="${tr('Close mission series')}">${icon('close', 18)}</button></div>
      <div class="series-choices" data-series-choices></div>
    </dialog>
    <dialog class="guide-dialog" aria-labelledby="guide-title"><div class="guide-head"><h2 id="guide-title">${icon('guide', 22)}${tr('Field guide')}</h2><button type="button" data-action="close-guide" class="icon-button" aria-label="${tr('Close field guide')}">${icon('close', 18)}</button></div>
      <div class="guide-content"><h3>${tr('Working at the bench')}</h3><p data-guide-intro>${tr('Start with the mission goals. Move the arm, watch how it responds, then choose <strong>Check mission</strong>. Open a hint when you want a clue.')}</p>
        <p data-robot-info></p>
        <h3>${tr('Inspect the robot')}</h3>
        <p>${tr('Drag to orbit. Scroll or pinch to zoom. Select Overview to return to the starting view. With the simulator focused, use the arrow keys to orbit, + and − to zoom, and Home to reset the camera.')}</p>
        <p data-reef-notebook hidden><a href="./reef-notebook.html${locale === 'az' ? '?lang=az' : ''}" target="_blank" rel="noopener">${tr('Open the Reef Rescue field notebook ↗')}</a><br>${tr('Record both surveys, then print or save your results as a PDF.')}</p>
        <h3>${tr('Python commands')}</h3><div data-guide-reference></div>
        <h3>${tr('Keyboard controls')}</h3><dl class="shortcuts"><div><dt><kbd>Tab</kbd></dt><dd>${tr('Move between controls')}</dd></div><div><dt data-guide-key><kbd>←</kbd> <kbd>→</kbd></dt><dd data-guide-key-action>${tr('Adjust a focused slider by one degree')}</dd></div><div><dt><kbd>Ctrl / ⌘</kbd> + <kbd>Enter</kbd></dt><dd>${tr('Run the code in the editor')}</dd></div><div><dt><kbd>Esc</kbd></dt><dd>${tr('Close the guide or return from an expanded view')}</dd></div></dl>
        <p data-rover-shortcuts hidden>${tr('For long drives choose a 30 cm step, then switch to 10 cm to approach the marker. With a rover button focused, use ↑ or ↓ to drive one step, ← or → to steer 15°, and P to stop and park.')}</p>
        <details class="mission-science" data-mission-science hidden><summary>${tr('About the Mars story')}</summary><p>${tr('Kite, Pip and Ember Station are part of this fictional expedition. Your Houston team rehearses the rover\'s sample run with a simulated arm under Mars gravity.')}</p><p>${tr('Curiosity surface images courtesy NASA/JPL-Caltech. Panoramas by MarsScapes.')}</p></details>
        <p class="save-status">${icon('save', 14)}<span data-save-label>${tr('Progress saved on this device')}</span></p>
      </div></dialog>`
  const $ = (s) => root.querySelector(s)
  const $$ = (s) => [...root.querySelectorAll(s)]
  let state = {}, missionKey = '', missionIndex = -1, mapOpen = !!handlers.startsOnMap, allJoints = false, currentCodeKey = '', referenceKey = ''
  let goalKey = '', sliderKey = '', mapKey = '', viewportExpanded = false
  const language = mountLanguage(root, () => ({seriesId: state.seriesId, mapOpen, saveWarning: state.saveWarning}))
  const viewport = $('[data-viewport]'), editor = $('[data-editor]')
  const guide = $('.guide-dialog'), expandButton = $('[data-action=expand]')
  const readouts = $('[data-readouts]'), commandGuide = $('[data-command-guide]')
  const survey = mountSurvey(root,handlers)
  const seriesDialog = $('.series-dialog')
  const medicalBench = mountMedical(root, handlers.onMedical)
  const suturingBench = mountSuturing(root, handlers)
  const skillsBench = mountSkills(root, handlers, codeMarkup)
  const updateRobot = mountRobotChoice(root, handlers.onRobot)
  let pendingActionFocus = false
  const python = mountEditor(root, () => {
    pendingActionFocus = document.activeElement?.matches('textarea[data-editor], [data-action=run]:focus-visible')
    handlers.onRun?.()
  })
  mountCamera(root, viewport)
  const dock = $('[data-rover-dock]'), pad = $('.drive-pad')
  const stepSelect = $('[data-rover-step]')
  const roverButtons = drivePad.map(control => pad.querySelector('[data-rover="' + control.id + '"]'))
  const rangeText = $('[data-rover-range]'), headingText = $('[data-rover-heading]')
  const targetText = $('[data-rover-target]'), phaseText = $('[data-rover-phase]'), cueText = $('[data-rover-cue]')
  const pointer = $('[data-rover-pointer]')
  let seriesOptionsKey = '', storyKey = '', resumeIndex = 0, started = false
  let guideContext = '', customGuideChoice = false, guideLayout = ''
  commandGuide.querySelector('summary').addEventListener('click', () => { customGuideChoice = true })

  const stackedBench = matchMedia('(max-width:960px), (max-width:1130px) and (max-aspect-ratio:9/10)')
  // Show the full reference when it fits with the active exercise. An explicit
  // open/close choice persists for the rest of the learner's time in this mode.
  function fitCommandGuide() {
    if (commandGuide.hidden || customGuideChoice || mapOpen) return
    commandGuide.open = !stackedBench.matches && innerHeight >= 640
    if (!commandGuide.open) return
    const rail = $('.lesson-tools')
    const guideBottom = commandGuide.getBoundingClientRect().bottom + rail.scrollTop
    if (rail.scrollHeight > rail.clientHeight || guideBottom > window.innerHeight - 56) commandGuide.open = false
  }
  window.addEventListener('resize', fitCommandGuide)
  const tallDesktop = window.matchMedia('(min-width: 961px) and (min-height: 1000px)')
  function positionReadouts() {
    const dock = tallDesktop.matches && !stackedBench.matches ? $('.tool-column') : $('.bench-main')
    if (readouts.parentElement !== dock) dock.append(readouts)
  }
  positionReadouts()
  tallDesktop.addEventListener('change', positionReadouts)
  stackedBench.addEventListener('change', positionReadouts)

  function completed() {return new Set(state.completed || [])}
  function activeMission() {return state.missions?.[state.missionIndex] || {}}
  function activeSeries() {
    return state.series?.find(item => item.id === state.seriesId) ||
      {id:'field', title:tr('Field Crew'), missions:state.missions || [], completed:state.completed || []}
  }
  function armDocked() {
    return state.seriesId !== 'mars' || !!(state.rover?.aligned && state.rover.parked)
  }
  function driveStep() { return stepSelect.value === '30' ? 30 : 10 }
  function setDriveLabels() {
    for (const [i, control] of drivePad.entries()) {
      if (control.act !== 'drive') continue
      const name = tr(control.id === 'forward' ? 'Drive forward {step} cm' : 'Reverse {step} cm', {step:driveStep()})
      roverButtons[i].setAttribute('aria-label', name)
      roverButtons[i].title = name + ' (' + tr(control.key.replace('Arrow', '')) + ')'
    }
  }

  function renderRover() {
    const mars = state.seriesId === 'mars' && !activeMission().scene?.openarm
    dock.hidden = !mars
    if (!mars) return
    const rover = state.rover
    const target = rover?.target
    const located = !!target && Number.isFinite(rover.positionError) && Number.isFinite(rover.heading)
    const ready = located && state.ready !== false && !state.loadError
    const atWork = located && armDocked()
    let phase = tr('Route'), cue = tr('Finding the next science stop…'), turn = 0
    if (located) {
      // Chassis heading is measured CCW from +X; the pointer shows the
      // direction to steer relative to the rover’s own forward axis.
      const bearing = rover.inRange ? target.heading :
        Math.atan2(target.y - rover.y, target.x - rover.x) * 180 / Math.PI
      turn = ((bearing - rover.heading + 540) % 360) - 180
      const side = turn < 0 ? tr('right') : tr('left')
      const angle = Math.round(Math.abs(turn))
      if (atWork) {
        phase = tr('Arm ready')
        cue = tr('Parked on target. Use the onboard arm.')
      } else if (rover.aligned) {
        phase = tr('On target')
        cue = tr('Press Park to set the brake and use the arm.')
      } else if (rover.inRange) {
        phase = tr('Line up')
        cue = tr('Turn {side} to face {heading}°, then park.', {side, heading:Math.round(target.heading)})
      } else {
        phase = state.roverBusy ? tr('Driving') : rover.parked ? tr('Brake set') : tr('Drive')
        if (angle > 8) cue = tr('Turn {side} about {angle}° toward the stop.', {side, angle})
        else if (driveStep() === 30 && rover.positionError < .27) cue = tr('Switch to 10 cm steps for the final approach.')
        else if (driveStep() === 10 && rover.positionError > .45) cue = tr('Choose a 30 cm step for this stretch.')
        else cue = tr('Drive in {step} cm steps, then park.', {step:driveStep()})
      }
    }
    assignText(targetText, target?.name || tr('Science stop'))
    assignText(phaseText, phase)
    assignText(cueText, cue)
    assignText(rangeText, located ? Math.round(rover.positionError * 100) + ' ' + tr('cm') : '—')
    assignText(headingText, located ? Math.round(rover.heading) + '°' : '—')
    pointer.setAttribute('transform', 'rotate(' + -Math.round(turn) + ' 22 22)')
    dock.dataset.docked = String(!!atWork)
    stepSelect.disabled = !ready || !!(state.busy || state.roverBusy)
    roverButtons.forEach((button, i) => {
      const canBrake = drivePad[i].act === 'park' && state.roverBusy
      const enabled = ready && ((!state.busy && !state.roverBusy) || canBrake)
      // Keep the buttons focusable during a short nudge so keyboard steering
      // works across successive moves and the brake stays within reach.
      button.setAttribute('aria-disabled', String(!enabled))
    })
  }
  function updateSeriesChooser() {
    const items = state.series || [activeSeries()]
    const openarm = !!activeMission().scene?.openarm
    const key = JSON.stringify([state.seriesId, openarm, items.map(({id,title,summary,missions,completed}) =>
      [id,title,summary,missions?.length || 0,completed?.length || 0])])
    if (key === seriesOptionsKey) return
    seriesOptionsKey = key
    updateSkipLink()
    const selected = activeSeries()
    root.dataset.series = selected.id
    root.toggleAttribute('data-openarm', openarm)
    assignText($('[data-series-current-name]'), selected.title)
    $('[data-action=series]').title = tr('Choose mission series · {series}', {series:selected.title})
    $('[data-action=series]').setAttribute('aria-label', tr('Choose mission series, current series {series}', {series:selected.title}))
    $('[data-reef-notebook]').hidden = selected.id !== 'reef'
    $('[data-mission-science]').hidden = selected.id !== 'mars' || openarm
    $('[data-rover-shortcuts]').hidden = selected.id !== 'mars' || openarm
    $('[data-action=camera-rover]').hidden = selected.id !== 'mars' || openarm
    $('[data-action=camera-arm]').hidden = selected.id !== 'mars' || openarm
    const medical = selected.id === 'medical', suturing = selected.id === 'suturing'
    const skills = selected.id === 'skills'
    const detail = $('[data-action=camera-pad]')
    detail.hidden = !suturing && !openarm && !skills
    const detailLabel = openarm || skills ? tr('Close-up') : tr('Pad detail')
    detail.setAttribute('aria-label', detailLabel)
    assignText(detail.querySelector('span'), detailLabel)
    $('[data-action=camera-side]').hidden = (!suturing || openarm) && !skills
    $('.segmented').hidden = suturing || openarm
    $('[data-mode=sliders]').textContent = medical ? tr('Manual') : tr('Sliders')
    assignText($('[data-side-description]'), medical ? tr('Your arm commands, written in Python.') : tr('Your slider moves, written in Python.'))
    $('[data-guide-intro]').innerHTML = selected.id === 'reef' ?
      tr('Use <strong>read</strong> to take a measurement. Tap a sensor name below the scene to locate it. Run your code to see its value. Save one in a variable, then use <strong>if</strong> to make a decision. Left steadies a load while Right picks up parts. Use <strong>both</strong> to carry a shared load. Choose <strong>Top view</strong> to see the layout. Open the run log to compare readings and trace your decisions. <strong>Try survey B</strong> changes the conditions and keeps your code. The survey data and limits are simulated for these exercises.') : skills ?
      tr('In the first six lessons, tap a block to add it under <strong>Start</strong>. Change its numbers and watch the Python change. Choose <strong>Python</strong> to type your own version. Your blocks and your typed draft are saved separately. Reset restores both starters. From lesson 7, write Python to inspect the line and deliver crates.') : openarm ?
      tr('Orange marks Left and teal marks Right. Use <strong>move</strong> to line up the jaws with the marked target, then give the action on a separate line. Run a few lines at a time and check the run log. Each run starts with both tools home. The model follows guided paths.') +
        (suturing ? (' ' + tr('This exercise uses a silicone practice pad and a simplified knot. It does not simulate tissue or thread forces.')) : '') : suturing ?
      tr('Watch the curved practice needle in the jaws. One tool guides it beneath the split pad. The other catches it at the opposite guide and draws the thread through. The pattern atlas shows the route above and below the seam. A bench clip finishes each strand. The model checks arm clearance and needle travel. It uses fixed guides and leaves out tissue forces, thread tension and knots.') : medical ?
      tr('Choose Left or Right. Move to a marked station, then open or close the gripper. Each move appears in the Python mirror. Give one tool room to leave the exchange cradle before the other moves in.') :
      tr('Start with the mission goals. Move the arm, watch how it responds, then choose <strong>Check mission</strong>. Open a hint when you want a clue.')
    $('[data-guide-key]').innerHTML = openarm || skills ? '<kbd>Esc</kbd>' : medical ? `<kbd>${tr('Space')}</kbd> / <kbd>Enter</kbd>` : '<kbd>←</kbd> <kbd>→</kbd>'
    assignText($('[data-guide-key-action]'), openarm || skills ? tr('Stop playback') : suturing ? tr('Orbit the focused workcell. Use + or − to zoom.') : medical ? tr('Activate a focused arm control') : tr('Adjust a focused slider by one degree'))
    const tabs = [], choices = []
    for (const item of items) {
      const isCurrent = item.id === selected.id
      const count = item.completed?.length || 0, total = item.missions?.length || 0
      const title = html(item.title), id = html(item.id)
      const progress = count + ' / ' + total
      const name = html(item.title + ', ' + tr('{done} of {total} missions complete', {done:count, total}))
      tabs.push('<button type="button" data-series-choice="' + id + '" aria-pressed="' + isCurrent + '" aria-label="' + name + '">' +
        '<span>' + title + '</span><small>' + progress + '</small></button>')
      const illustration = seriesArt[item.id]?.(false) ?? missionPatch(item.missions?.[0]?.id)
      choices.push('<button type="button" class="series-choice" data-series-choice="' + id + '" aria-label="' + name + '" aria-pressed="' + isCurrent + '">' +
        '<span class="series-choice-art">' + illustration + '</span>' +
        '<span class="series-choice-copy"><strong>' + title + '</strong><span>' + html(item.summary) + '</span></span>' +
        '<span class="series-choice-footer"><span>' + tr('{done} of {total} complete', {done:count, total}) + '</span><span>' + tr('View map') + ' ' + icon('arrow', 15) + '</span></span></button>')
    }
    $('[data-map-series]').innerHTML = tabs.join('')
    $('[data-series-choices]').innerHTML = choices.join('')
  }
  function updateStory() {
    const item = activeSeries(), done = completed(), missions = state.missions || []
    const finished = missions.length > 0 && done.size === missions.length
    const frontier = missions.findIndex((_, index) => !done.has(index))
    resumeIndex = !done.has(missionIndex) ? missionIndex : frontier >= 0 ? frontier : missions.length - 1
    started = !finished && handlers.hasWork?.(resumeIndex)
    const key = [item.id, done.size, resumeIndex, finished, started].join('/')
    if (storyKey === key) return
    storyKey = key
    const title = finished ? (item.endingTitle || item.title + (' ' + tr('complete'))) : item.title
    const summary = item.intro || item.summary
    assignText($('[data-map-title]'), title)
    $('[data-page-summary]').hidden = finished
    assignText($('[data-page-summary]'), summary)
    $('[data-series-ending]').hidden = !finished
    assignText($('[data-series-ending]'), finished ? item.ending || tr('Your crew completed every mission. Revisit any stop on the map.') : '')
    assignText($('[data-story-origin]'), storyOrigins[item.id] ?? tr('Robotics workbench'))
    $('[data-map-art]').innerHTML = seriesArt[item.id]?.(finished) ?? missionPatch(missions[finished ? missions.length - 1 : 0]?.id)
    assignText($('[data-resume-text]'), finished ? tr('Revisit final mission') : tr(started ? 'Resume mission {number}' : 'Start mission {number}', {number:two(resumeIndex + 1)}))
  }
  function updateSkipLink() {
    // The homepage loads assets under /v2/. Skip within the current document
    // even when its base URL points to that other directory.
    const skip = $('.skip')
    skip.href = new URL(mapOpen ? '#map' : '#control-desk', location.href).href
    assignText(skip, mapOpen ? tr('Skip to mission map') : tr('Skip to robot controls'))
  }
  function toggleMap(open) {
    const changed = mapOpen !== open
    mapOpen = open
    updateSkipLink()
    $('[data-workspace]').hidden = open
    $('[data-map]').hidden = !open
    for (const button of $$('.nav-tab')) {
      if ((button.dataset.action === 'map') === open) button.setAttribute('aria-current', 'page')
      else button.removeAttribute('aria-current')
    }
    assignText($('[data-page-title]'), open ? tr('Mission map') : tr('Robot workbench'))
    if (changed) handlers.onMapChange?.(open)
    if (!open) skillsBench.resize()
    else updateMap()
    window.dispatchEvent(new Event('resize'))
  }
  function updateMap() {
    updateStory()
    const count = state.missions?.length || 0
    $('[data-map-list]').dataset.count = count
    // The return row is centred when it has one fewer mission.
    const halfTile = 50 / Math.max(1, Math.ceil(count / 2))
    const end = count % 2 ? 2 * halfTile : halfTile
    $('.map-route path').setAttribute('d', `M${halfTile} 24H89Q96 24 96 37V63Q96 76 89 76H${end}`)
    const done = completed()
    const unlocked = state.unlocked ? new Set(state.unlocked) : null
    const frontier = (state.missions || []).findIndex((_, idx) => !done.has(idx))
    const markup = (state.missions || []).map((m, i) => {
      const locked = !done.has(i) && i !== state.missionIndex && (unlocked ? !unlocked.has(i) : i > frontier && frontier !== -1)
      const status = done.has(i) ? 'complete' : i === state.missionIndex ? 'current' : locked ? 'locked' : 'available'
      const statusLabel = {complete:tr('Complete'), current:tr('Current mission'), locked:tr('Locked'), available:tr('Open mission')}[status]
      const actionLabel = locked ? tr('After mission {number}', {number:two(i)}) : done.has(i) ? tr('Revisit mission') : i === resumeIndex && started ? tr('Resume mission') : tr('Start mission')
      const stateIcon = locked ? 'lock' : done.has(i) ? 'check' : 'arrow'
      const mapTitle = m.shortTitle || m.title
      const skills = state.seriesId === 'skills'
      const mode = skills ? (m.blocks ? (tr('Blocks + Python.') + ' ') : (tr('Python only.') + ' ')) : ''
      const label = (tr('Mission') + ' ') + (i + 1) + ', ' + mapTitle + (mapTitle === m.title ? '' : ' (' + m.title + ')') + '. ' + mode + statusLabel + '. ' + actionLabel
      return '<li><button type="button" data-mission-index="' + i + '" data-status="' + status + '" aria-label="' + html(label) + '" ' + (locked ? 'disabled' : '') + '>' +
        '<span class="map-index">' + two(i + 1) + '</span>' +
        (skills ? '<span class="map-mode">' + (m.blocks ? `<span>${tr('Blocks')}</span>+ ` : '') + 'Python</span>' : '') +
        '<span class="map-emblem">' + missionPatch(m.id) + '</span>' +
        '<span class="map-title"><strong>' + html(mapTitle) + '</strong><small>' + html(m.concept) + '</small></span>' +
        '<span class="map-status">' + icon(stateIcon, 14) + actionLabel + '</span></button></li>'
    }).join('')
    if (mapKey !== markup) {$('[data-map-list]').innerHTML = markup; mapKey = markup}
  }
  function renderSliders(mission) {
    const joints = state.joints || [], guided = joints.filter((j) => j.guided !== false)
    const subset = guided.length ? guided : joints
    const shown = allJoints ? joints : subset
    const selector = $('[data-action=all-joints]')
    selector.hidden = subset.length === joints.length
    selector.setAttribute('aria-expanded', allJoints)
    assignText($('[data-all-joints-label]'), allJoints ? tr('Guided joints') : tr('All joints'))
    const key = JSON.stringify(shown.map(({id,label,min,max,step,unit}) => [id,label,min,max,step,unit]))
    if (key !== sliderKey) {
      $('[data-joint-list]').innerHTML = shown.map((j) => {
        const label = j.label || j.id
        return '<div class="joint" data-joint-wrap="' + html(j.id) + '"><div class="joint-head"><label for="joint-' + html(j.id) + '">' + html(label) + '</label><output for="joint-' + html(j.id) + '"></output></div><div class="joint-rail"><input type="range" id="joint-' + html(j.id) + '" data-joint="' + html(j.id) + '" min="' + html(j.min) + '" max="' + html(j.max) + '" step="' + html(j.step || 1) + '"><i class="target-tick" hidden></i></div><div class="range-labels"><span>' + html(j.min) + '°</span><span data-target-label></span><span>' + html(j.max) + '°</span></div></div>'
      }).join('')
      sliderKey = key
    }
    const wraps = $$('[data-joint-wrap]')
    shown.forEach((j, i) => {
      const el = wraps[i], range = el.querySelector('input'), unit = j.unit ?? '°'
      const value = Number.isFinite(j.value) ? j.value : Number(j.value) || 0
      if (Number(range.value) !== value) range.value = value
      assignText(el.querySelector('output'), value + unit)
      range.setAttribute('aria-valuetext', value + (' ' + tr('degrees')))
      range.style.setProperty('--fill', (100 * (value - j.min) / (j.max - j.min)) + '%')
      range.disabled = state.busy || state.roverBusy || state.ready === false || !armDocked()
      const target = j.target ?? mission.targets?.[j.id]
      const tick = el.querySelector('.target-tick')
      tick.hidden = !Number.isFinite(target)
      if (!tick.hidden) tick.style.left = (100 * (target - j.min) / (j.max - j.min)) + '%'
      assignText(el.querySelector('[data-target-label]'), tick.hidden ? '' : (tr('Goal') + ' ') + target + unit)
    })
  }
  function toolText(value) {
    return value && root.hasAttribute('data-clamp') ? clampInstructions(value) : value
  }

  function referenceRows(items) {
    return items.map((item) => {
      const code = Array.isArray(item) ? item[0] : item.code ?? item.command ?? ''
      const desc = Array.isArray(item) ? item[1] : item.description ?? item.explanation ?? item.text ?? ''
      return '<div class="ref-row"><code>' + html(code) + '</code><span>' + html(toolText(desc)) + '</span></div>'
    }).join('')
  }
  function syncExpanded(value) {
    viewportExpanded = value
    for (const el of $$('.masthead, .skip, .lesson-tools, .readouts')) el.inert = value
    $('.stage').classList.toggle('is-expanded', value)
    document.body.classList.toggle('sim-expanded', value)
    expandButton.innerHTML = icon(value ? 'minimize' : 'expand', 16)
    expandButton.setAttribute('aria-label', value ? tr('Exit expanded view') : tr('Expand simulator'))
    expandButton.setAttribute('aria-pressed', String(value))
    window.dispatchEvent(new Event('resize'))
  }

  let measured = {}, readoutKey = ''
  let readoutCells = [], dialMode = '', dialTarget = null
  const dial = $('[data-dial]'), dialNeedle = $('[data-dial-needle]'), dialFinger = $('[data-dial-finger]')
  function renderDial(mission) {
    const isGripper = mission.joints?.length === 1 && mission.joints[0] === 'gripper'
    dialMode = isGripper ? 'gripper' : 'base'
    $('[data-bearing-dial]').toggleAttribute('hidden', isGripper)
    $('[data-gripper-dial]').toggleAttribute('hidden', !isGripper)
    dialTarget = mission.scene?.targetAngle
    const marker = $('[data-dial-target]')
    marker.toggleAttribute('hidden', !Number.isFinite(dialTarget))
    if (Number.isFinite(dialTarget)) marker.setAttribute('transform', 'rotate(' + -dialTarget + ' 32 33)')
  }
  function renderDialPosition() {
    if (!dialMode) return
    if (!Number.isFinite(measured[dialMode])) { dial.setAttribute('aria-label', tr('Waiting for the measured joint angle')); return }
    const value = Math.round(measured[dialMode])
    if (dialMode === 'gripper') dialFinger.setAttribute('transform', 'rotate(' + (value - 15) * .48 + ' 36 41)')
    else dialNeedle.setAttribute('transform', 'rotate(' + -value + ' 32 33)')
    const goal = dialMode === 'base' && Number.isFinite(dialTarget) ? tr(', goal {target} degrees', {target:dialTarget}) : ''
    dial.setAttribute('aria-label', tr('Measured {joint} angle {value} degrees', {joint:tr(dialMode), value}) + goal)
  }
  function focusMission() {
    $('.lesson-tools').scrollTop = 0
    window.scrollTo({top:0})
    $('[data-mission-title]').focus({preventScroll:true})
  }
  function renderReadings() {
    const joints = state.joints || []
    renderDialPosition()
    const visible = state.seriesId !== 'skills' && !activeMission().scene?.openarm && state.seriesId !== 'medical' && state.seriesId !== 'suturing' && armDocked() && joints.some(joint => Number.isFinite(measured[joint.id]))
    $('[data-readouts]').hidden = !visible
    if (!visible) return
    const key = JSON.stringify(joints.map(({id, label, guided}) => [id, label, guided]))
    if (key !== readoutKey) {
      $('[data-readout-list]').innerHTML = joints.map(joint =>
        '<div data-guided="' + !!joint.guided + '"><dt>' + html(joint.label) + '</dt><dd>—</dd></div>'
      ).join('')
      readoutCells = [...$('[data-readout-list]').querySelectorAll('dd')]
      readoutKey = key
    }
    joints.forEach((joint, index) => {
      const angle = measured[joint.id]
      const rounded = Math.round(angle * 10) / 10
      assignText(readoutCells[index], Number.isFinite(angle) ? decimal(rounded) + '°' : '—')
    })
  }

  function renderGoals(mission) {
    const goals = (mission.steps || mission.goals || []).map((goal, i) => ({
      text: toolText(typeof goal === 'string' ? goal : goal.text), met: !!state.stepChecks?.[i],
    }))
    const goalHeading = $('[data-goal-heading]')
    if (state.mode === 'blocks' && mission.id === 'skills-home') goals[0].text = mission.objective
    if (state.seriesId === 'mars' && !mission.scene?.openarm) {
      const parked = armDocked(), stop = state.rover?.target?.name || tr('the science stop')
      assignText(goalHeading, tr(parked ? 'Parked at {place}' : 'Park at {place}', {place:stop}))
      goalHeading.dataset.met = String(parked)
    } else {
      assignText(goalHeading, tr('Mission goals'))
      delete goalHeading.dataset.met
    }
    const markup = goals.map(({text, met}, i) =>
      '<li data-met="' + met + '"><span class="goal-check" aria-hidden="true">' + (met ? icon('check', 12) : i + 1) +
      '</span><span>' + (met ? `<span class="visually-hidden">${tr('Reached.')} </span>` : '') + html(text) + '</span></li>'
    ).join('')
    if (goalKey !== markup) { $('[data-goal-list]').innerHTML = markup; goalKey = markup }
  }

  function render(next) {
    const starting = next.busy && !state.busy
    const showResult = next.feedback && next.feedback !== state.feedback
    state = next
    language.disabled = !!(state.busy || state.roverBusy)
    const mission = activeMission()
    updateSeriesChooser()
    updateRobot(state, mission)
    const newMissionKey = (state.seriesId || 'field') + '/' + mission.id
    if (missionKey !== newMissionKey) {
      python.close()
      missionKey = newMissionKey
      allJoints = false
      if (state.seriesId === 'medical') medicalBench.choose(mission.id === 'med-right' ? 'right' : 'left')
      stepSelect.value = '10'
      setDriveLabels()
      pendingActionFocus = false
      $('[data-command-guide]').open = false
      missionIndex = state.missionIndex
      $('[data-mission-patch]').innerHTML = missionPatch(mission.id)
      renderDial(mission)
    }
    const total = state.missions?.length || 0, done = completed().size
    const isMars = state.seriesId === 'mars', isMedical = state.seriesId === 'medical', isSkills = state.seriesId === 'skills'
    const isWorkcell = isSkills || state.seriesId === 'suturing' || !!mission.scene?.openarm
    renderRover()
    $('[data-rover-last]').hidden = !isMars || !state.lastRoverCode
    assignText($('[data-rover-command]'), state.lastRoverCode || '')
    const holding = $('[data-holding]')
    holding.hidden = !isMars || typeof state.holding !== 'boolean'
    if (!holding.hidden) {
      holding.dataset.value = String(state.holding)
      assignText($('[data-held-label]'), state.holding ? tr('Holding') : tr('Clear'))
    }
    const ready = state.ready !== false && !state.loadError, loading = !ready
    const codeMode = isWorkcell || (state.mode || mission.mode) === 'code'
    root.toggleAttribute('data-code-mode', state.mode === 'code')
    const symbol = $('[data-control-symbol]')
    const symbolName = state.mode === 'blocks' ? 'cube' : codeMode ? 'code' : 'sliders'
    if (symbol.dataset.symbol !== symbolName) {
      symbol.innerHTML = icon(symbolName, 20)
      symbol.dataset.symbol = symbolName
    }
    survey(state,mission)
    suturingBench.update(state, mission)
    medicalBench.show(isMedical, !codeMode)
    if (isMedical) medicalBench.update(state.medical, ready, state.busy)
    const won = state.feedback?.kind === 'success'
    $('.mission').classList.toggle('mission-complete', won)
    assignText($('[data-progress-label]'), done + ' / ' + total)
    const segments = $('.segments')
    if (segments.children.length !== total) segments.innerHTML = '<span></span>'.repeat(total)
    for (let i = 0; i < total; i++) segments.children[i].classList.toggle('done', completed().has(i))
    segments.setAttribute('aria-valuemax', total)
    segments.setAttribute('aria-valuenow', done)
    segments.setAttribute('aria-valuetext', tr('{done} of {total} missions complete', {done, total}))
    assignText($('[data-mission-count]'), (isMars ? 'Mars ' : state.seriesId === 'reef' ? (tr('Dive') + ' ') : (tr('Mission') + ' ')) + two(missionIndex + 1) + ' / ' + two(total))
    assignText($('[data-concept]'), toolText(mission.concept))
    assignText($('[data-mission-title]'), toolText(mission.title))
    let brief = mission.brief
    if (isSkills && state.robot === 'so101') brief = brief.replace('OpenArm', 'SO-101')
    assignText($('[data-brief]'), toolText(brief))
    renderGoals(mission)
    const hintCount = state.hintCount || 0
    const hintTotal = state.hintTotal ?? mission.hints?.length ?? 0
    $('[data-action=hint]').disabled = hintTotal > 0 && hintCount >= hintTotal
    assignText($('[data-hint-label]'), hintCount ? (hintCount >= hintTotal ? tr('Hints explored') : tr('Next hint')) : tr('Get a hint'))
    assignText($('[data-hint-counter]'), hintTotal ? hintCount + ' / ' + hintTotal : '')
    assignText($('[data-hint-text]'), toolText(state.hint))
    const feedback = state.feedback || {}
    const f = $('[data-feedback]')
    f.hidden = !feedback.text
    if (f.dataset.kind !== (feedback.kind || 'info')) {
      f.dataset.kind = feedback.kind || 'info'
      $('[data-feedback-icon]').innerHTML = icon(kindIcon[f.dataset.kind] || 'info', 18)
    }
    assignText($('[data-feedback-text]'), toolText(feedback.text))
    $('[data-action=check]').hidden = won || codeMode
    $('[data-action=hint]').hidden = won
    $('[data-action=restore-work]').hidden = !feedback.restore
    $('[data-hint-text]').hidden = won || !state.hint
    $('[data-action=check]').disabled = !ready || state.busy || state.roverBusy
    $('[data-action=next]').hidden = !won
    assignText($('[data-next-label]'), missionIndex + 1 < total ? tr('Next mission') : isMars || isMedical || isWorkcell ? tr('Read the ending') : tr('View mission map'))
    $('[data-stage-message]').hidden = !loading
    $('[data-action=retry]').hidden = !state.loadError
    $('.loader').hidden = !!state.loadError
    assignText($('[data-load-text]'), state.loadError ? String(state.loadError.message || state.loadError) : tr('Starting the simulator…'))
    assignText($('[data-sim-status]'), state.loadError ? tr('Offline') : loading ? tr('Starting') : tr('Live simulation'))
    $('.sim-status').classList.toggle('is-live', ready)
    for (const modeButton of $$('[data-mode]')) {
      modeButton.setAttribute('aria-pressed', String(modeButton.dataset.mode === (state.mode || mission.mode)))
      modeButton.disabled = !!(state.busy || state.roverBusy)
    }
    $('[data-slider-area]').hidden = codeMode
    $('[data-editor-area]').hidden = !codeMode
    skillsBench.update(state, mission, mapOpen)
    assignText($('[data-control-heading]'), state.mode === 'blocks' ? tr('Your program') : codeMode ? tr('Python editor') : isMedical ? tr('Arm controls') : tr('Joint controls'))
    assignText($('[data-control-link]'), state.mode === 'blocks' ? tr('Go to blocks') : codeMode ? tr('Edit Python') : tr('Controls'))
    $('[data-action=to-controls]').disabled = !!state.busy
    $('[data-joint-list]').hidden = isMedical
    if (isMedical) $('[data-action=all-joints]').hidden = true
    else if (!codeMode) renderSliders(mission)
    python.update(state)
    const wasStopping = document.activeElement === $('[data-action=suture-stop]')
    const wasRunning = document.activeElement === $('[data-action=run]')
    $('[data-action=run]').disabled = !ready || state.busy || state.roverBusy
    $('[data-action=run]').hidden = !!(isWorkcell && state.busy)
    $('[data-action=suture-stop]').hidden = !isWorkcell || !state.busy
    $('[data-stitch-pace]').hidden = !isWorkcell
    $('[data-playback-speed]').disabled = !ready
    if (isWorkcell && wasStopping && !state.busy) $('[data-action=run]').focus({preventScroll:true})
    if (isWorkcell && wasRunning && state.busy) $('[data-action=suture-stop]').focus({preventScroll:true})
    assignText($('[data-run-label]'), state.busy && !state.roverBusy ? tr('Running…') : state.mode === 'blocks' ? tr('Run blocks') : tr('Run Python'))
    $('[data-mirror-heading]').hidden = codeMode
    $('[data-side-description]').hidden = codeMode || isMedical
    $('[data-command-guide]').hidden = !codeMode
    $('.mirror').classList.toggle('is-code', codeMode)
    $('[data-mirror-code]').hidden = codeMode
    $('[data-mirror-label]').hidden = codeMode
    $('[data-reference]').hidden = !codeMode
    const preview = Array.isArray(state.preview) ? state.preview.join('\n') : (state.preview ?? '')
    const codeKey = missionKey + '/' + preview + '/' + (state.previewJoint || '')
    if (currentCodeKey !== codeKey) {
      const mirror = $('[data-mirror-code]')
      mirror.innerHTML = codeMarkup(isMedical && !preview ? tr('# Make a move to see its code.') : preview, state.previewJoint)
      if (isMedical) mirror.scrollTop = mirror.scrollHeight
      currentCodeKey = codeKey
    }
    const refs = state.commandReference?.length ? state.commandReference : helpCommands
    const roverReference = isMars && !isWorkcell ? `<details class="rover-reference"><summary>${tr('Drive with Python')}</summary><p>${tr('Put rover commands first. A program with a rover command starts this leg from its departure mark. An arm-only run keeps your parked rover in place.')}</p>` + referenceRows(travelCommands) + '</details>' : ''
    const refHtml = referenceRows(refs) + roverReference
    if (referenceKey !== refHtml) {
      assignText($('[data-examples-count]'), refs.length + (refs.length === 1 ? (' ' + tr('example')) : (' ' + tr('examples'))))
      $('[data-reference]').innerHTML = refHtml
      $('[data-guide-reference]').innerHTML = refHtml
      referenceKey = refHtml
    }
    const context = missionKey + '/' + codeMode
    if (guideContext !== context) { customGuideChoice = false; guideContext = context }
    const layout = context + '/' + hintCount + '/' + (feedback.text || '')
    if (guideLayout !== layout) { fitCommandGuide(); guideLayout = layout }
    if (state.saveWarning) assignText($('[data-save-label]'), state.saveWarning)
    renderReadings()
    if (mapOpen) updateMap()
    if (!mapOpen && isWorkcell && stackedBench.matches) {
      // Bring playback and its outcome into view when the program sits below
      // the scene. Keep Stop accessible even with a narrow or zoomed viewport.
      const stage = $('.stage')
      if (starting && stage.getBoundingClientRect().top < 0) {
        stage.scrollIntoView({block:'start', behavior:'instant'})
      }
      if (showResult && !viewportExpanded && !root.querySelector('dialog[open]')) {
        const target = won ? $('[data-action=next]') : f
        target.scrollIntoView({block:'nearest', behavior:'instant'})
      }
    }
    if (pendingActionFocus && !state.busy) {
      const focus = document.activeElement
      if (won && !mapOpen && !viewportExpanded &&
        (focus === document.body || focus?.matches('textarea[data-editor], [data-action=check], [data-action=run]'))) {
        $('[data-action=next]').focus()
      }
      pendingActionFocus = false
    }
  }

  function openStation(index) {
    if (index !== state.missionIndex || completed().has(index)) handlers.onMission?.(index)
    toggleMap(false)
    focusMission()
  }
  function focusMapStory() {
    window.scrollTo({top:0})
    $('[data-map-title]').focus({preventScroll:true})
  }
  function drive(button) {
    const control = drivePad.find(item => item.id === button?.dataset.rover)
    if (!control || state.seriesId !== 'mars' || button.getAttribute('aria-disabled') === 'true') return
    const value = control.act === 'drive' ? Math.sign(control.value) * driveStep() : control.value
    handlers.onRover?.(control.act, value)
  }
  stepSelect.addEventListener('change', () => {setDriveLabels(); renderRover()})
  pad.addEventListener('keydown', event => {
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return
    const index = drivePad.findIndex(item => item.key === (event.key === 'p' ? 'P' : event.key))
    if (index < 0) return
    event.preventDefault()
    drive(roverButtons[index])
  })
  root.addEventListener('click', (e) => {
    const btn = e.target.closest('button')
    if (!btn || btn.disabled) return
    if (btn.dataset.rover) {drive(btn); return}
    if (btn.dataset.missionIndex !== undefined) {
      openStation(Number(btn.dataset.missionIndex))
      return
    }
    if (btn.dataset.seriesChoice) {
      if (seriesDialog.open) seriesDialog.close()
      toggleMap(true)
      if (btn.dataset.seriesChoice !== state.seriesId) handlers.onSeries?.(btn.dataset.seriesChoice)
      focusMapStory()
      return
    }
    if (btn.dataset.mode) {handlers.onMode?.(btn.dataset.mode); skillsBench.resize(); return}
    switch (btn.dataset.action) {
      case 'workspace': toggleMap(false); focusMission(); break
      case 'map': toggleMap(true); focusMapStory(); break
      case 'to-controls':
        $('#control-desk').focus({preventScroll:true})
        $('#control-desk').scrollIntoView({block:'start'})
        break
      case 'series': seriesDialog.showModal(); break
      case 'close-series': seriesDialog.close(); break
      case 'resume-series': openStation(resumeIndex); break
      case 'guide': guide.showModal(); break
      case 'close-guide': guide.close(); break
      case 'all-joints': allJoints = !allJoints; renderSliders(activeMission()); break
      case 'check': pendingActionFocus = btn === document.activeElement; handlers.onCheck?.(); break
      case 'next':
        if (missionIndex + 1 >= state.missions.length) {
          toggleMap(true)
          focusMapStory()
        } else {
          handlers.onMission?.(missionIndex + 1)
          focusMission()
        }
        break
      case 'hint': handlers.onHint?.(); break
      case 'run': python.runCode(); break
      case 'use-blocks':
        python.close()
        handlers.onUseBlocks?.()
        editor.focus()
        break
      case 'restore-work':
        handlers.onRestoreWork?.()
        if (state.mode === 'code') editor.focus()
        else $('#control-desk').focus()
        break
      case 'suture-stop': handlers.onSuturing?.('stop'); break
      case 'reset': python.close(); handlers.onReset?.(); break
      case 'retry': handlers.onRetryLoad?.(); break
      case 'camera-home': handlers.onCamera?.('home'); break
      case 'camera-rover': handlers.onCamera?.('rover'); break
      case 'camera-arm': handlers.onCamera?.('arm'); break
      case 'camera-robot': handlers.onCamera?.('robot'); break
      case 'camera-pad': handlers.onCamera?.('pad'); break
      case 'camera-side': handlers.onCamera?.('side'); break
      case 'camera-top': handlers.onCamera?.('top'); break
      case 'expand': syncExpanded(!viewportExpanded); break
    }
  })
  $('[data-playback-speed]').addEventListener('change', event => handlers.onSuturing?.('speed', Number(event.target.value)))
  root.addEventListener('input', (e) => {
    const input = e.target
    if (input.dataset.joint) handlers.onJoint?.(input.dataset.joint, Number(input.value))
    if (input === editor) handlers.onCode?.(editor.value)
  })
  for (const dialog of [guide, seriesDialog, $('.robot-dialog')]) {
    dialog.addEventListener('click', (e) => {
      if (e.target !== dialog) return
      const rect = dialog.getBoundingClientRect()
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close()
    })
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && viewportExpanded && !root.querySelector('dialog[open]')) {syncExpanded(false); expandButton.focus()}
    else if (e.key === 'Escape' && (state.seriesId === 'skills' || state.seriesId === 'suturing' || activeMission().scene?.openarm) && state.busy && !mapOpen && !root.querySelector('dialog[open]')) handlers.onSuturing?.('stop')
  })

  return { viewport, render, showMap() { toggleMap(true) }, setSuturing(value) {
    if (state.seriesId !== 'suturing') return
    state.suturing = value
    suturingBench.updateLive(value)
  }, setMedical(medical) {
    if (state.seriesId !== 'medical') return
    state.medical = medical
    medicalBench.update(medical, state.ready !== false && !state.loadError, state.busy)
  }, setRover(rover) {
    if (state.seriesId !== 'mars') return
    const wasDocked = armDocked()
    state.rover = rover
    renderRover()
    if (wasDocked !== armDocked()) {
      renderGoals(activeMission())
      renderReadings()
      if (state.mode === 'sliders') renderSliders(activeMission())
    }
  }, setReadings(values) {
    measured = values || {}
    renderReadings()
    // Preserve the learner's requested angle while the physical joint settles.
    for (const j of $$('[data-joint]')) {
      const reading = values?.[j.dataset.joint]
      if (Number.isFinite(reading)) j.title = (tr('Measured position:') + ' ') + decimal(reading) + '°'
    }
  }}
}
