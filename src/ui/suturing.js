import { SUTURING_PAD_MAP, SUTURING_PATTERNS } from '../learning/suturing.js'
import { icon } from './icons.js'

const rubricLabels = {
  recognition: 'Pattern recognition',
  construction: 'Pattern construction',
  coordination: 'Arm coordination',
}
const escapeText = text => String(text ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]))
const cap = word => word ? word[0].toUpperCase() + word.slice(1) : '—'
const text = (node, value) => { if (node.textContent !== value) node.textContent = value }

const sutureScores = `<dl class="suture-scores" data-suture-scores aria-label="Assessment results" hidden>
  ${Object.entries(rubricLabels).map(([key,label]) => '<div data-score-group="' + key + '"><dt>' + label + '</dt><dd data-suture-score="' + key + '">—</dd></div>').join('')}
</dl>`

export const sutureStage = `<section class="suture-dock" data-suture-dock aria-label="Practice pad and arm measurements" hidden>
  <div class="suture-inspection" data-suture-inspection hidden>
    <div class="suture-diagrams">
      <figure><figcaption>Target</figcaption><div data-suture-diagram="target"></div></figure>
      <figure><figcaption>Your pad</figcaption><div data-suture-diagram="actual"></div></figure>
    </div>
    <div class="suture-pattern-tools">
      <label data-suture-question hidden><span>Which pattern does the target show?</span>
        <select data-suture-pattern><option value="">Choose a pattern</option>${SUTURING_PATTERNS.map(p => '<option value="' + escapeText(p.id) + '">' + escapeText(p.title) + '</option>').join('')}</select>
      </label>
      <p class="suture-summary"><b data-suture-phase role="status"></b><span data-suture-strands></span></p>
      <p class="suture-key"><i class="under" aria-hidden="true"></i>Under pad <i class="over" aria-hidden="true"></i>On top</p>
    </div>
  </div>
  <div class="suture-arm-bar">
    <dl class="suture-arms">
      ${['left','right'].map(side => '<div data-suture-arm="' + side + '"><dt>' + cap(side) + ' arm</dt><dd><b data-site>—</b><span data-role>—</span></dd></div>').join('')}
    </dl>
    ${sutureScores}
    <div class="suture-lab-tools" role="group" aria-label="Lab references"><button type="button" data-suture-atlas>${icon('guide', 16)}<span>Pattern atlas</span></button><button type="button" data-suture-log>${icon('prompt', 16)}<span>Run log</span></button></div>
  </div>
</section>`
export const sutureDialog = `<dialog class="suture-dialog" aria-labelledby="suture-dialog-title"><div class="guide-head"><h2 id="suture-dialog-title"></h2><button type="button" class="icon-button" data-close-suture aria-label="Close lab reference">${icon('close', 18)}</button></div><div class="suture-reference-content" data-suture-content></div></dialog>`

// A route alternates between a needle pass under the pad and a surface link.
// In the close-up diagrams the clipped bridge is drawn just above the dashed
// route so both layers remain legible when they share the same endpoints.
function diagram(routes, name, guidesMap = SUTURING_PAD_MAP) {
  const guides = Object.entries(guidesMap).map(([site, [x, y]]) => {
    const left = site.startsWith('A')
    return `<text x="${x + (left ? -8 : 8)}" y="${y + 3.4}" text-anchor="${left ? 'end' : 'start'}">${site}</text><circle cx="${x}" cy="${y}" r="3.6"/>`
  }).join('')
  const strands = routes.filter(route => route.sites.length).map(({sites, linkCount, clipped, tied}) => {
    const points = sites.map(site => guidesMap[site])
    const trace = '<polyline data-sites="' + sites.join(' ') + '" points="' + points.map(p => p.join(',')).join(' ') + '"/>'
    let surface = ''
    for (let i = 0; i < linkCount; i++) {
      surface += '<path class="on-pad" d="M' + points[2 * i + 1] + 'L' + points[2 * i + 2] + '"/>'
    }
    if ((clipped || tied) && points.length === 2) {
      const [[x1,y1], [x2,y2]] = points
      surface += '<path class="on-pad" d="M' + x1 + ',' + y1 + 'Q' + (x1+x2)/2 + ',' + ((y1+y2)/2-13) + ' ' + x2 + ',' + y2 + '"/>'
    }
    if (tied && points.length === 4) {
      surface += '<path class="on-pad" d="M' + points[3] + 'L' + points[0] + '"/>'
    }
    return trace + surface
  }).join('')
  const attached = [...new Set(routes.flatMap(route => route.sites))].map(site => {
    const [x,y] = guidesMap[site]
    return `<circle class="attached-guide" cx="${x}" cy="${y}" r="3.2"/>`
  }).join('')
  const description = routes.map(({sites, linkCount, clipped, tied}) => {
    const arcs = sites.filter((_, i) => i % 2 === 0).map((entry, i) => entry + ' to ' + sites[2*i + 1])
    const upper = tied ? 'tied strand' : clipped ? 'clipped bridge' : (linkCount + ' surface links')
    return arcs.join(', ') + ' under pad, ' + upper
  }).join('; ') || 'no drawn passes'
  return `<svg class="peg-diagram" viewBox="-7 1 114 78" role="img" aria-label="${escapeText(name + ', ' + description)}" focusable="false"><path class="pad-seam" d="M50 2v77"/>${guides}${strands}${attached}</svg>`
}

const targetRoutes = paths => paths.map(sites => ({
  sites, linkCount: sites.length / 2 - 1, clipped: sites.length === 2,
}))

// OpenArm pads have one or two rows. Use the same A/B convention as the
// six-guide trainer, but draw only the guides actually on this fixture.
function openArmGuides(mission) {
  if (!mission.scene?.openarm) return SUTURING_PAD_MAP
  return mission.targetPaths[0].length === 2
    ? {A1:[24,40], B1:[76,40]}
    : {A1:[24,22], B1:[76,22], A2:[24,58], B2:[76,58]}
}

function openArmRoutes(cell, mission) {
  if (!cell) return []
  const done = cell.mission.steps.slice(0, cell.step)
  const count = done.filter(step => step.kind === 'pull').length
  const sites = mission.targetPaths[0].slice(0, count * 2)
  return count ? [{sites, linkCount: count - 1, tied: done.at(-1).kind === 'tie'}] : []
}

function observedRoutes(strands) {
  return strands.map(strand => {
    const sites = (strand.passes || []).filter(pass => pass.captured && pass.drawn)
      .flatMap(pass => [pass.fromSite, pass.toSite])
    return {sites, linkCount: Math.min(strand.links?.length || 0, Math.max(0, sites.length / 2 - 1)), clipped: !!strand.closure?.length}
  }).filter(route => route.sites.length)
}

const section = `<article class="suture-atlas-entry">
  <svg class="suture-section" viewBox="0 0 132 82" role="img" aria-label="Cross-section of the practice pad. The dashed curve passes below the seam. A solid bridge crosses above it." focusable="false">
    <rect x="2" y="32" width="60" height="38" rx="5" fill="#adc7be"/><rect x="70" y="32" width="60" height="38" rx="5" fill="#adc7be"/>
    <path d="M25 32Q66 18 107 32" fill="none" stroke="#80522d" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M25 32Q66 87 107 32" fill="none" stroke="#574675" stroke-width="3" stroke-dasharray="4 3"/>
    <g fill="#fff7dd" stroke="#524664" stroke-width="2"><circle cx="25" cy="32" r="3"/><circle cx="107" cy="32" r="3"/></g>
    <g font-family="sans-serif" font-weight="bold" font-size="12" text-anchor="middle" fill="#3e3a4b"><text x="25" y="20">A</text><text x="107" y="20">B</text></g>
  </svg><div><h3>A stitch from the side</h3><p>The needle curves under the seam from an entry to an exit. The other jaw catches it and draws the thread through.</p><p>The dashed line marks a pass inside the pad. A solid line marks thread on top.</p></div></article>`

function describeEvent(event) {
  const from = event.from || 'free pose', to = event.to || 'free pose'
  switch (event.type) {
    case 'move': return cap(event.arm) + ' moved from ' + from + ' to ' + to + '.'
    case 'overlap': return 'Both tips moved together for ' + event.ticks + ' simulation frames.'
    case 'transfer': return 'The needle passed from ' + from + ' to ' + to + '.'
    case 'pierce': return 'Needle entered the pad at ' + (event.fromSite || event.site) + '.'
    case 'emerge': return 'Needle emerged at ' + (event.toSite || event.site) + '.'
    case 'capture': return cap(event.receiver || event.arm) + ' caught the emerged needle.'
    case 'draw': return cap(event.receiver || event.arm) + ' drew the thread through.'
    case 'finish': return 'Clipped strand ' + (event.strand + 1) + ' · ' + (event.sites || []).join(' → ')
    case 'decision': return [event.left, event.test, event.right, '→', event.pass ? 'True' : 'False'].join(' ')
    case 'openarm': case 'blocked': return event.message
    case 'complete': return 'Program finished.'
    case 'stop': case 'stopped': return 'Program stopped.'
    default: return cap(event.type)
  }
}

function passageLabel(passage, tip) {
  if (!passage) return ''
  switch (passage.stage) {
    case 'driving':
      if (passage.entry && tip && tip[2] < passage.entry[2]) return 'Under seam · ' + passage.fromSite + ' → ' + passage.toSite
      return 'Driving ' + passage.fromSite + ' → ' + passage.toSite
    case 'emerged': return 'Tip out at ' + passage.toSite
    case 'captured': return cap(passage.receiver) + ' has the needle'
    case 'drawing': return cap(passage.receiver) + ' drawing thread'
    case 'returning': return 'Returning needle to ' + cap(passage.driver)
    default: return 'Needle pass ' + passage.fromSite + ' → ' + passage.toSite
  }
}

export function mountSuturing(root, handlers) {
  const $ = selector => root.querySelector(selector)
  const dock = $('[data-suture-dock]'), scores = $('[data-suture-scores]'), dialog = $('.suture-dialog')
  const select = $('[data-suture-pattern]'), inspection = $('[data-suture-inspection]'), question = $('[data-suture-question]')
  const target = $('[data-suture-diagram=target]'), actual = $('[data-suture-diagram=actual]')
  const phase = $('[data-suture-phase]'), strandCount = $('[data-suture-strands]')
  const arms = ['left', 'right'].map(side => {
    const group = $('[data-suture-arm=' + side + ']')
    return {side, site:group.querySelector('[data-site]'), role:group.querySelector('[data-role]')}
  })
  let activeMission, snapshot, targetId, actualKey, scoreKey, currentDialog, logLength = -1
  function renderLog() {
    const events = (snapshot?.events || []).filter(event => event.type !== 'anchor')
    const content = $('[data-suture-content]')
    content.innerHTML = events.length ? '<ol class="suture-log">' + events.map(event =>
      '<li><b>Line ' + (Number(event.line) || 1) + '</b><span>' + escapeText(describeEvent(event)) + '</span></li>').join('') + '</ol>' :
      '<p>Run a program to see what the arms did on each line.</p>'
  }
  function openReference(title) {
    currentDialog = title
    text($('#suture-dialog-title'), title)
    if (title === 'Run log') renderLog()
    else $('[data-suture-content]').innerHTML = section + SUTURING_PATTERNS.map(pattern =>
      '<article class="suture-atlas-entry">' + diagram(targetRoutes(pattern.paths), pattern.title) + '<div><h3>' + escapeText(pattern.title) + '</h3><p>' + escapeText(pattern.description) + '</p><p>' + escapeText(pattern.tradeoff) + '</p></div></article>'
    ).join('')
    dialog.showModal()
    dialog.scrollTop = 0
  }
  $('[data-suture-atlas]').addEventListener('click', () => openReference('Pattern atlas'))
  $('[data-suture-log]').addEventListener('click', () => openReference('Run log'))
  $('[data-close-suture]').addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return
    const bounds = dialog.getBoundingClientRect()
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close()
  })
  select.addEventListener('change', () => handlers.onSuturing?.('pattern', select.value))
  function updateLive(value) {
    snapshot = value
    if (dock.hidden || !activeMission) return
    for (const {side, site, role} of arms) {
      if (activeMission.scene?.openarm) {
        const pose = snapshot?.poses?.[side]
        text(site, pose?.holding || 'Open')
        text(role, '')
        continue
      }
      const arm = snapshot?.arms?.[side]
      text(site, arm?.moving ? 'Moving' : cap(arm?.site || (arm ? 'free pose' : '')))
      text(role, snapshot?.holder ? (side === snapshot.holder ? 'Needle' : 'Receiver') : '')
      role.dataset.holding = String(snapshot?.holder === side)
    }
    if (!inspection.hidden) {
      const pass = snapshot?.passage
      phase.dataset.stage = pass?.stage || 'idle'
      const step = snapshot?.mission?.steps?.[snapshot.step]
      text(phase, activeMission.scene?.openarm
        ? (step ? step.action : 'Knot secured')
        : passageLabel(pass, snapshot?.shuttle?.tip))
      const strands = snapshot?.strands || []
      const openarm = activeMission.scene?.openarm
      const routes = openarm ? openArmRoutes(snapshot, activeMission) : observedRoutes(strands)
      const finished = openarm ? Number(!!routes[0]?.tied) : strands.filter(strand => strand.finished).length
      const key = JSON.stringify([routes, finished])
      if (key !== actualKey) {
        actual.innerHTML = diagram(routes, 'Your pad', openArmGuides(activeMission))
        const passCount = routes.reduce((total, route) => total + route.sites.length / 2, 0)
        text(strandCount, passCount + (passCount === 1 ? ' pass' : ' passes') + ' · ' + finished + (finished === 1 ? ' finished strand' : ' finished strands'))
        actualKey = key
      }
    }
    const eventCount = snapshot?.events?.length || 0
    if (dialog.open && currentDialog === 'Run log' && logLength !== eventCount) renderLog()
    logLength = eventCount
  }
  function update(state, mission) {
    const openarm = !!mission.scene?.openarm
    const active = state.seriesId === 'suturing' || openarm
    dock.setAttribute('aria-label', state.seriesId === 'reef' ? 'Subsea tools and run log' : state.seriesId === 'mars' ? 'Arm measurements' : 'Practice pad and arm measurements')
    $('[data-suture-atlas]').hidden = openarm
    dock.hidden = !active
    scores.hidden = !active || !mission.rubrics?.length
    if (!active) { activeMission = null; return }
    activeMission = mission
    inspection.hidden = !mission.targetPaths?.length
    question.hidden = !mission.quiz
    dock.classList.toggle('has-quiz', !!mission.quiz)
    if (targetId !== mission.id) {
      targetId = mission.id
      if (inspection.hidden) target.innerHTML = ''
      else {
        const routes = targetRoutes(mission.targetPaths)
        if (openarm) routes[0].tied = true
        target.innerHTML = diagram(routes, 'Target stitches', openArmGuides(mission))
      }
      actualKey = ''
    }
    select.value = state.patternAnswer || ''
    select.disabled = !!state.busy
    updateLive(openarm ? state.openarm : state.suturing)
    const marks = state.stepChecks || [], domains = mission.rubrics || []
    const key = mission.id + '/' + marks.map(Boolean).join('/')
    if (scoreKey === key) return
    scoreKey = key
    for (const kind of Object.keys(rubricLabels)) {
      const cell = $('[data-suture-score=' + kind + ']')
      const total = domains.filter(domain => domain === kind).length
      const met = domains.filter((domain, index) => domain === kind && marks[index]).length
      cell.parentElement.hidden = !total
      cell.dataset.met = met
      cell.dataset.total = total
      cell.dataset.status = met === total && total ? 'met' : 'pending'
      text(cell, met + ' / ' + total)
      cell.setAttribute('aria-label', met + ' of ' + total + ' met')
    }
  }
  return {update, updateLive}
}
