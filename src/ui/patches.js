import { reefPatches } from './reef-art.js'
import { medicalPatches } from './medical-art.js'
import { marsPatches } from './mars-art.js'
import { suturingPatches } from './suturing-art.js'
import { skillsPatches } from './skills-art.js'

// Original mission emblems. Shared edging keeps the instruments legible
// together on the map. The interior drawings identify the particular task.
const ink = '#1e2c44'
const paper = '#fff5d8'
const cases = {
  orbit: 'M26 8h43l16 18v35L66 80H28L9 61V26Z',
  shield: 'M47 4 80 16Q85 18 85 23L83 52Q81 68 50 84Q47 86 44 84Q13 70 11 53L9 23Q9 18 14 16Z',
  seal: 'M47 4C70 4 88 22 88 45S69 85 47 85 6 67 6 45 24 4 47 4Z',
  octagon: 'M28 6H66L86 26V62L66 82H28L8 62V26Z',
  pennant: 'M13 9H81Q85 9 85 13V60Q85 63 81 65L49 83Q47 85 44 83L13 65Q9 63 9 60V13Q9 9 13 9Z',
}
const patches = {
  ...skillsPatches,
  ...reefPatches,
  ...marsPatches,
  ...medicalPatches,
  ...suturingPatches,
  'first-contact': {
    shape: 'shield', color: '#ff945d',
    art: `<path d="M19 61q11-7 20-2 12-9 32-4" fill="none" opacity=".4"/>
      <path d="m43 51-8 15h22l-8-15" fill="#ffe39a"/><path d="M31 67h29v4H31z" fill="${ink}"/>
      <path d="M23 37q0 22 23 21 14 0 19-13L27 32q-4-1-4 5Z" fill="${paper}"/>
      <path d="M25 33 65 46q7-13-11-20Z" fill="#496b9d"/><path d="m45 38 9-12" fill="none"/>
      <circle cx="55" cy="24" r="3.4" fill="#ffe66c"/>
      <path d="M62 20q5 4 6 10m-2-16q8 5 10 13" fill="none" stroke="${paper}" stroke-width="3.3"/>
      <path d="m27 20 1.5 4 4 1.2-4 1.5-1.5 4-1.5-4-4-1.5 4-1.2Z" fill="${paper}" stroke="none"/>`,
  },
  'speak-python': {
    shape:'octagon', color:'#cee78c',
    art:`<path d="m20 30 48-8 8 37-50 10Z" fill="#5f82c8"/>
      <path d="m20 25 48-8 8 37-50 10Z" fill="${paper}"/><path d="m25 31 39-7 5 25-39 7Z" fill="#354c6f"/>
      <path d="m32 36 7 3-5 6m10 1 11-2" fill="none" stroke="#c9f3af" stroke-width="3.2"/>
      <path d="m38 65 21-4 3 6-21 4Z" fill="#ffc474"/>
      <path d="m70 13 1-5m3 9 4-3" fill="none" stroke-width="2"/>`,
  },
  'sweep-the-bench': {
    shape:'seal', color:'#8fc9d7',
    art:`<path d="M19 55a29 29 0 0 1 57 0l-29 9Z" fill="#fbefc8"/><path d="m47 63 4-35a26 26 0 0 1 18 12Z" fill="#a6c95a"/>
      <path d="m22 49 5 1m0-15 4 4m8-11 1 5m16-4-2 5m14 3-4 3" fill="none" stroke-width="2.1"/>
      <path d="m43 60 17-23 1 3-10 24Z" fill="#e36748"/><circle cx="47" cy="63" r="5" fill="#f6ba65"/>
      <path d="M24 23q18-11 38-3m-2-4 4 5-6 2" fill="none"/>`,
  },
  'size-the-gap': {
    shape:'pennant', color:'#b9b4ee',
    art:`<g transform="rotate(-12 47 43)"><path d="M18 25h60v9H23v22l-6-5Z" fill="${paper}"/>
      <path d="M27 26v4m7-4v5m7-5v4m7-4v5m7-5v4m7-4v5m7-5v4" fill="none" stroke-width="1.6"/>
      <path d="M48 32h15v12h-6v15l-7-6V43h-2Z" fill="#fda268"/>
      <path d="M24 55h24m-20-3-4 3 4 3m16-6 4 3-4 3" fill="none" stroke-width="2.1"/></g>
      <path d="M37 68h20" stroke="${ink}" stroke-width="2" stroke-dasharray="2 4"/>`,
  },
  'mirror-moves': {
    shape:'shield', color:'#8dd3b4',
    art:`<path d="M47 18v50" stroke="${ink}" stroke-dasharray="2 4"/>
      <path d="M20 54a27 27 0 0 1 20-25l2 29Z" fill="#718cc4"/><path d="m74 54-22 4 2-29a27 27 0 0 1 20 25Z" fill="#f98559"/>
      <path d="m42 58-13-18m23 18 13-18" fill="none" stroke="${paper}" stroke-width="3"/>
      <circle cx="42" cy="58" r="3.5" fill="${paper}"/><circle cx="52" cy="58" r="3.5" fill="${paper}"/>
      <path d="M25 25h12m-8-4-4 4 4 4m28-4h12m-4-4 4 4-4 4" fill="none" stroke-width="2.5"/>`,
  },
  'signal-in-threes': {
    shape:'octagon', color:'#ffce67',
    art:`<rect x="20" y="28" width="54" height="32" rx="6" fill="#365e61"/>
      <path d="M24 46h5l4-11 5 17 5-10 5 4 5-12 5 17 4-9h7" fill="none" stroke="#d6ef79" stroke-width="2.8"/>
      <path d="M21 23q17-11 42-3m-4-5 6 5-7 3M71 65q-17 10-42 3m4 5-6-5 7-3" fill="none" stroke-width="2.5"/>
      <circle cx="26" cy="33" r="1.6" fill="#ffc785" stroke="none"/>`,
  },
  'repair-the-route': {
    shape:'seal', color:'#f9a8a0',
    art:`<path d="M24 60v-9h11V35h15" fill="none" stroke="#975c64" stroke-dasharray="2 4"/>
      <path d="M62 20a13 13 0 0 0-15 17L28 56a6 6 0 0 0 8 9l20-20a13 13 0 0 0 16-16l-9 8-7-6Z" fill="#eeebce"/>
      <circle cx="33" cy="60" r="2" fill="#e19c84"/><path d="m25 24 3 6 6 1-5 4v6l-5-4-6 1 3-5-2-6Z" fill="#ffcf73" stroke-width="1.7"/>
      <path d="M53 64h16m-4-4 4 4-4 4" fill="none"/>`,
  },
  'special-delivery': {
    shape:'pennant', color:'#f4c775',
    art:`<path d="m25 31 24-10 22 11-22 12Z" fill="${paper}"/>
      <path d="m25 31 24 13v25L25 55Z" fill="#f58a57"/><path d="m49 44 22-12v24L49 69Z" fill="#d7674b"/>
      <path d="m33 27 23 13 8-4-23-12Z" fill="#85b4be"/><path d="m56 40 8-4v9l-8 5Z" fill="#75a4ae"/>
      <path d="m30 45 11 6v7l-11-6Z" fill="${paper}" stroke-width="1.3"/>
      <path d="m14 51 6-2m-4 9 5-2m49-35 2-5m3 10 5-2" fill="none" stroke-width="2"/>`,
  },
}
export function missionPatch(id) {
  const {shape, color, art} = patches[id] || patches['first-contact']
  const outline = cases[shape]
  return `<svg class="mission-patch" viewBox="0 0 94 90" aria-hidden="true" focusable="false" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="${outline}" transform="translate(1.4 2)" fill="${ink}" opacity=".68"/>
    <path d="${outline}" fill="${paper}" stroke="${ink}" stroke-width="2.5"/>
    <g transform="translate(47 45) scale(.9) translate(-47 -45)">
      <path d="${outline}" fill="${color}" stroke="${ink}" stroke-width="1.4"/>
      <path d="${outline}" transform="translate(47 45) scale(.93) translate(-47 -45)" stroke="${ink}" stroke-width="1.2" opacity=".65" stroke-dasharray="2 4"/>
    </g>
    <g stroke="${ink}" stroke-width="2.4">${art}</g>
  </svg>`
}
