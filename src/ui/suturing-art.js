// Original printed patches. Row 1 is the far edge of the synthetic pad.
const ink = '#2d3149'
const cream = '#fff3d8'
const silver = '#dbe3de'
const thread = '#49366f'
const coral = '#ed9269'
const teal = '#64beb4'
const rubber = '#e1a394'
const tray = '#36535b'
const holder = color => `<path d="M0 4 11 2l8-9-4-5-10 9-7-1Z" fill="${color}"/><path d="m15-12 4-3 5 1 2-4 3 2-2 6-6 1-2 3Z" fill="${cream}"/><circle cx="9" cy="-1" r="2.1" fill="${ink}" stroke="none"/>`
const pad = `<rect x="21" y="19" width="51" height="50" rx="7" fill="${tray}"/><rect x="25" y="23" width="43" height="42" rx="4" fill="${rubber}"/><path d="M46 25q-1 11 0 19t0 19" stroke="#945d59" stroke-width="2"/>`
const guides = [30,44,58].map(y => [34,59].map(x => `<ellipse cx="${x}" cy="${y}" rx="2.7" ry="2.2" fill="${ink}" stroke="${cream}" stroke-width="1.1"/>`).join('')).join('')
const routes = {
  separate: 'M34 30Q46 34 59 30 M34 44Q46 48 59 44 M34 58Q46 62 59 58',
  continuous: 'M34 30Q46 34 59 30Q47 34 34 44Q46 48 59 44Q45 50 34 58Q46 62 59 58',
  crossed: 'M34 30Q45 40 59 44M34 44Q48 39 59 30',
  shifted: 'M34 44Q46 55 59 58M34 58Q46 52 59 44',
}
function drawnRoute(kind) {
  return pad + guides + `<path d="${routes[kind]}" stroke="${thread}" stroke-width="2.9" fill="none"/>`
}
const tips = `<g transform="translate(18 54)">${holder(coral)}</g><g transform="translate(75 54) scale(-1 1)">${holder(teal)}</g>`
const curvedTool = `<path d="M36 41c2 10 16 13 23 1-8 8-19 6-20-2Z" fill="${silver}" stroke="${ink}" stroke-width="1.2"/><path d="M37 41c-7-5-9 3-15 3" fill="none" stroke="${thread}" stroke-width="1.7"/>`
const tiedEnd = `<path d="m58 44 8-5m-8 5 8 5" stroke="${thread}" stroke-width="3"/><circle cx="58" cy="44" r="3.5" fill="${cream}" stroke="${thread}"/>`
const mattress = `<path d="M34 32h24M34 56h24" stroke="${thread}" stroke-width="1.8" stroke-dasharray="2 4"/>
  <path d="M34 32q-5 12 0 24M58 32v24" stroke="${thread}" stroke-width="3.5"/>
  <g stroke="${thread}" fill="${cream}" stroke-width="1.8"><circle cx="34" cy="32" r="2.8"/><circle cx="58" cy="32" r="2.8"/><circle cx="34" cy="56" r="2.8"/><circle cx="58" cy="56" r="2.8"/></g>` + tiedEnd
export const suturingPatches = {
  orient: {shape:'shield', color:'#c2b7e2', art:tips + curvedTool},
  parallel: {shape:'octagon',color:'#a9d8ca',art:`<g transform="translate(19 49)">${holder(coral)}</g><g transform="translate(40 59)">${holder(teal)}</g><path d="m23 31 12-10m-5 0h6l-1 6m18 5 10-9m-5 0h6l-1 6" fill="none"/>`},
  exchange: {shape:'pennant',color:'#efc28e',art:tips + curvedTool + `<path d="M34 27q13-9 26 0m-5 1 6-1-2-5" fill="none"/>`},
  separate: {shape:'seal',color:'#a2d3d0',art:drawnRoute('separate')},
  continuous: {shape:'pennant',color:'#f3c58b',art:drawnRoute('continuous')},
  debug: {shape:'octagon',color:'#d3b9dc',art:drawnRoute('crossed')},
  challenge: {shape:'shield',color:'#f0ce83',art:drawnRoute('shifted')},
  'suturing-openarm-interrupted': {
    shape:'octagon', color:'#b7d5e3',
    art:pad + `<path d="M34 44h24" stroke="${thread}" stroke-width="3.6"/>
      <circle cx="34" cy="44" r="2.8" fill="${cream}" stroke="${thread}"/>
      <path d="M31 32h11m-4-4 4 4-4 4m24 20H51m4 4-4-4 4-4" stroke="${cream}"/>` + tiedEnd,
  },
  'suturing-openarm-mattress': {
    shape:'seal', color:'#e7be95', art:pad + mattress,
  },
}

// A section across the practice seam exposes the curved shuttle beneath its
// two guides. The filament leaves the eye held by the coral driving jaw.
export function suturingLandscape(completed = false) {
  return `<svg class="suturing-landscape" viewBox="0 0 380 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <rect width="380" height="150" fill="#514561"/>
    <path d="m0 47 380-29M0 83l380-29M0 119l380-29M52 150l328-25M60 0 33 150M141 0l-26 150M222 0l-26 150M303 0l-26 150" fill="none" stroke="#71657d" stroke-width="1.2"/>
    <g stroke="${ink}" stroke-linejoin="round" stroke-linecap="round">
      <path d="m57 83 43-34 192 7 26 11-2 31-45 31-209-8-10-8Z" fill="#29404b" stroke-width="2.5"/>
      <path d="m56 82 39-30q4-4 13-4l197 7 12 9-44 39-209-9Z" fill="#819798" stroke-width="2"/>
      <path d="m68 82 39-28 86 3-25 31-4 21-94-5Zm112 8 27-32 93 3-39 31-1 21-82-3Z" fill="#ad6d65" stroke-width="1.8"/>
      <path d="m68 81 38-29q3-2 8-2l81 3-25 32-4 6-94-4Zm109 10 28-37 91 3q6 1 6 4l-39 32Z" fill="${rubber}" stroke-width="1.6"/>
      <path d="m170 85 25-32 8 1-25 34" fill="#754e50" stroke-width="1"/>
      ${completed ? `<g transform="matrix(1.65 .06 -.69 .92 143 26)" fill="none" stroke-width="2">${mattress}</g>` : `
      <path d="M182 56q16 6 32 0" fill="none" stroke="${thread}" stroke-width="3"/>
      <g fill="#304d59" stroke="#f4cbb2" stroke-width="1.6"><ellipse cx="151" cy="88" rx="5" ry="2.5"/><ellipse cx="207" cy="90" rx="5" ry="2.5"/></g>
      <path d="M94 43c11 6 1 16 12 21 8 4 15-4 27-6" fill="none" stroke="${thread}" stroke-width="4"/>
      <path d="M131 53c6 9 12 26 22 36 14 16 35 19 52 2 7-7 13-15 15-23-1 12-5 21-12 28-18 18-42 15-58-2-11-12-17-28-22-36Z" fill="${silver}" stroke="#3d424c" stroke-width="1.8"/>
      <path d="M158 95c17 14 31 13 44 1" fill="none" stroke="#faf5db" stroke-width="1.6"/>
      <path d="M131 57l2 3" stroke="#53565b" stroke-width="1.9"/>`}
      <g stroke-width="2.5">
        <path d="m-8 1 20-9 44 16 30 4 13 15-7 14-23-6-29-12-24-4Z" fill="${coral}"/>
        <circle cx="78" cy="25" r="8" fill="#65565d"/><circle cx="78" cy="25" r="3" fill="#d4aa84" stroke-width="1.5"/>
        <path d="m90 25 13 4 23 18 10 6-2 4-12-6-24-16-10-2Zm-4 11 11 1 25 17 9 7 3-3-12-10-26-18-9-1Z" fill="${cream}"/>
      </g>
      <g transform="translate(280 19) rotate(165) scale(2.5)">${holder(teal)}</g>
    </g>
  </svg>`
}
