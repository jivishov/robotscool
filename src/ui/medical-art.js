// The relay is an engineering exercise. Its landmarks show the tools and
// fixtures on the teaching bench, in the same teal/coral as the two arms.
const teal = '#5cb7aa', coral = '#ec916e', ivory = '#fff6d8', ink = '#253e48'
const block = '<path d="m-8-4 8-4 8 4-8 5Z" fill="#ffdf81"/><path d="m-8-4 8 5v9l-8-5Z" fill="#e4a845"/><path d="m0 1 8-5v9l-8 5Z" fill="#c8873e"/>'
function arm(color) {
  return `<path d="M-3 2h24l-2-6H0Z" fill="${ivory}"/><path d="m5-3 2-14-4-12 5-4 9 16-2 14Z" fill="${color}"/>
    <path d="m6-31 15-9 6 3-17 12Z" fill="${color}"/><path d="m21-40 7 3 6 5-3 3-6-5-4 1Z" fill="${ivory}"/>
    <path d="m31-33 5 2-1 4m-6-4 2 4 3 1" fill="none"/><circle cx="8" cy="-29" r="3.5" fill="${ivory}"/><circle cx="11" cy="-15" r="3" fill="${ivory}"/>`
}
const fiber = '<path d="M20 66h54" fill="none" stroke="#668b83" stroke-dasharray="2 4" stroke-width="2"/>'
export const medicalPatches = {
  'med-left': {shape:'pennant',color:'#b4dbba',art:`<g transform="translate(23 63)">${arm(teal)}</g><g transform="translate(65 52) scale(.73)">${block}</g>${fiber}`},
  'med-right': {shape:'shield',color:'#f2c3a7',art:`<g transform="translate(73 63) scale(-1 1)">${arm(coral)}</g><path d="m20 51 7 4 9-4v7l-9 5-7-4Z" fill="${ivory}"/>${fiber}`},
  'med-together': {shape:'orbit',color:'#a9d5c8',art:`<circle cx="47" cy="41" r="15" fill="${ivory}"/><path d="M47 31v10l7 4M42 20h10" fill="none" stroke-width="3"/><g transform="translate(18 65) scale(.53)">${arm(teal)}</g><g transform="translate(76 65) scale(-.53 .53)">${arm(coral)}</g>`},
  'med-cradle': {shape:'octagon',color:'#c0d4b1',art:`<path d="m21 49 26-13 26 13-26 14Z" fill="${ivory}"/><path d="m21 49 26 14 26-14v7L47 71 21 57Z" fill="${teal}"/><g transform="translate(47 38) scale(1.3)">${block}</g><path d="M26 33v9m-4-4 4 4 4-4m35-10v9m-4-4 4 4 4-4" fill="none"/>`},
  'med-relay': {shape:'seal',color:'#f0c78e',art:`<path d="m18 35 11 2 11 11-4 5-9-7-9 1Z" fill="${teal}"/><path d="m76 42-9-1-14 11 4 6 10-7 9 1Z" fill="${coral}"/><g transform="translate(47 40)">${block}</g><path d="M25 57q15 17 38 4l-6-2m6 2-1 6" fill="none"/>`},
  'med-clearance': {shape:'shield',color:'#accecb',art:`<path d="m20 58 13-22 7 4-11 24Z" fill="${teal}"/><path d="m74 58-13-22-7 4 11 24Z" fill="${coral}"/><path d="M34 28h26m-21-5-5 5 5 5m16-10 5 5-5 5" fill="none"/><path d="m39 56 6 5 10-13" fill="none" stroke="${ink}" stroke-width="4"/>`},
  'med-dispatch': {shape:'octagon',color:'#b9d8b5',art:`<path d="m17 51 21-10 22 10-22 12Z" fill="${ivory}"/><path d="m17 51 21 12 22-12v7L38 70 17 59Z" fill="${teal}"/><g transform="translate(38 42)">${block}</g><path d="M60 48V22l14 4-4 5 4 5-14-4" fill="${coral}"/>`},
  'med-finale': {shape:'pennant',color:'#efca8a',art:`<path d="M26 30h40v28H26Z" fill="${ivory}"/><path d="m22 30 24-12 25 12Z" fill="${teal}"/><path d="M22 57h48v6H22Z" fill="${coral}"/><path d="M29 64v4m34-4v4" fill="none"/><g transform="translate(46 44) scale(.76)">${block}</g><path d="m17 32 2-5m52-9 3-4m0 8 5-1" fill="none"/>`},
}

// A window onto a fictional Houston teaching lab. The paired robots and the
// sample stand are drawn in a common work surface plane.
export function medicalLandscape(complete=false) {
  return `<svg class="medical-landscape" viewBox="0 0 380 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <rect width="380" height="150" fill="#b4d9d2"/><path d="M0 75V57h14V39h16v21h11V45h11v-8h9v22h14v-9h13v12h11V30l8-7 10 8v23h8V38h18v20h18v-9h13v15h22V42h17v11h14V32h13v24h17v-9h15v14h28V41h12v11h20v-8h14v18h37v18Z" fill="#80b3ab"/>
    <path d="M0 75q51-21 100-10t98 6q76-23 182-4v26H0Z" fill="#67a395"/><path d="M0 86q70-19 144-8t139-5q42-8 97-3" fill="none" stroke="#d1dfbe" stroke-width="4"/>
    <path d="M0 0h380v7H0Zm51 0h6v80h-6Zm269 0h6v84h-6Z" fill="#568c84"/><path d="M0 93q186-22 380 0v57H0Z" fill="#315d60"/>
    <path d="m38 101 142-23 162 22-123 38Z" fill="#f2e7ce" stroke="#294d52" stroke-width="3"/><path d="m38 101 181 37 123-38v9l-123 37-181-37Z" fill="#a8c3ad" stroke="#294d52" stroke-width="2"/>
    <path d="m98 102 31 5m24 4 22 4m20-3 24-6m20-5 20-5" fill="none" stroke="#a9ae92" stroke-width="2.5" stroke-dasharray="4 3"/>
    <g stroke="#27484e" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">
      <g transform="translate(83 99) scale(1.28)">${arm(teal)}</g><g transform="translate(287 96) scale(-1.22 1.22)">${arm(coral)}</g>
      <path d="m162 104 18-5 21 4-18 6Z" fill="${ivory}"/><g transform="translate(${complete ? '247 99':'183 101'}) scale(.68)">${block}</g>
      <path d="m226 100 16-4 21 3-15 6Z" fill="none" stroke="#b99a69" stroke-width="1.5"/>
    </g></svg>`
}
