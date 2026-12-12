// The same white arm and taped parcel identify the factory on the map
// and on the learner's ten embroidered mission patches.
const ink = '#1e3349', ceramic = '#fff8df', teal = '#45b9b1', orange = '#f78f45', gold = '#ffcd5b'
const parcel = `<path d="m-14-7 14-6 14 6-14 7Z" fill="${gold}"/>
  <path d="M-14-7 0 0v14l-14-7Z" fill="${orange}"/><path d="M0 0 14-7V7L0 14Z" fill="#c9653b"/>
  <path d="m-9-10 14 7v6l4-2v-6l-14-7Z" fill="${ceramic}" stroke="none"/>`
const jaws = `<path d="M-12-6v10l-5 5v11h4v-9l6-4V-6Zm24 0v10l5 5v11h-4v-9L7 7V-6Z" fill="#506070"/>
  <rect x="-12" y="-9" width="24" height="12" rx="3" fill="${ceramic}"/>
  <path d="M-5-3H5" stroke="${teal}" stroke-width="4"/>`
function arm(joint) {
  return `<path d="M20 65v-5l7-2V47L40 25l7-2 15 13-5 6-12-8-8 17v7l5 2v5Z" fill="${ceramic}"/>
    <path d="M56 40v6l-5 5m10-15 6 6v5" stroke-width="3"/>
    <path d="M25 59h13" stroke="${teal}" stroke-width="3"/>
    <circle cx="32" cy="50" r="6" fill="${joint === 'shoulder' ? orange : ink}"/>
    <circle cx="44" cy="29" r="6" fill="${joint === 'elbow' ? orange : ink}"/>
    <path d="M32 50h.1M44 29h.1" stroke="${ceramic}" stroke-width="3"/>`
}

export const skillsPatches = {
  'skills-home': {
    shape:'shield', color:'#ffce69',
    art:arm() + `<path d="M48 58l8-7 8 7v7H48Z" fill="${teal}"/><path d="M56 61v4" stroke="${ceramic}"/>`,
  },
  'skills-shoulder': {
    shape:'octagon', color:'#a9ddd5',
    art:arm('shoulder') + `<path d="M18 47q-1-13 10-21m-8 1 8-1v8" stroke-width="3"/>`,
  },
  'skills-elbow': {
    shape:'seal', color:'#afcfed',
    art:arm('elbow') + `<path d="M54 19q17 5 19 22l-5-5m5 5 3-7" stroke-width="3"/>`,
  },
  'skills-gripper': {
    shape:'pennant', color:'#fac3a5',
    art:`<path d="M39 17h16v12H39Z" fill="${ceramic}"/><g transform="translate(47 32) scale(1.18)">${jaws}</g>
      <path d="M14 51h9l-4-4m4 4-4 4m61-4h-9l4-4m-4 4 4 4" stroke-width="2.5"/>
      <rect x="39" y="48" width="16" height="15" rx="2" fill="${gold}"/>`,
  },
  'skills-timed': {
    shape:'seal', color:'#9ddedb',
    art:`<path d="M43 28v-7h8v7m10 3 5-5" stroke-width="4"/><rect x="38" y="17" width="18" height="6" rx="2" fill="${orange}"/>
      <circle cx="47" cy="47" r="21" fill="${ceramic}"/><path d="M47 31a16 16 0 0 1 14 24l-14-8Z" fill="${gold}" stroke="none"/>
      <path d="M47 34v13l11 6" stroke-width="3"/><circle cx="47" cy="47" r="2.6" fill="${ink}"/>
      <path d="M18 38h7m-9 9h6m-4 9h7"/>`,
  },
  'skills-wave': {
    shape:'orbit', color:'#f9ce7d',
    art:`<path d="m33 65 3-16 11-6 9 6 4 16Z" fill="${ceramic}"/><g transform="translate(47 41) rotate(-165) scale(.93)">${jaws}</g>
      <circle cx="47" cy="48" r="5" fill="${teal}"/>
      <path d="M24 40q0-10 6-17m-9 2q-4 6-4 11m50 8q6-7 6-14m-2 19q6-4 7-10" stroke-width="3"/>`,
  },
  'skills-inspect': {
    shape:'shield', color:'#aed4ea',
    art:`<path d="M19 54h54v8H19Z" fill="${teal}"/><path d="M25 58h.1M34 58h.1M43 58h.1M52 58h.1M61 58h.1" stroke-width="3.3"/>
      <path d="m50 45 14 10" stroke-width="7"/><circle cx="41" cy="36" r="16" fill="${ceramic}"/>
      <g transform="translate(41 36) scale(.68)">${parcel}</g><path d="m60 24 4-5m0 10 6-1"/>`,
  },
  'skills-place': {
    shape:'octagon', color:'#acdcd0',
    art:`<path d="M39 15h16v13H39Z" fill="${ceramic}"/><g transform="translate(47 31)">${jaws}</g>
      <g transform="translate(47 51) scale(.85)">${parcel}</g><path d="M32 68h30M72 39v16l-5-5m5 5 5-5" stroke-width="3"/>`,
  },
  'skills-relay': {
    shape:'seal', color:'#f3c4a2',
    art:`<g transform="translate(32 46) scale(.91)">${parcel}</g><g transform="translate(62 46) scale(.91)">${parcel}</g>
      <path d="M26 32q18-20 40-4l-8 1m8-1-3-7m5 38q-18 20-40 4l8-1m-8 1 3 7" stroke-width="3"/>`,
  },
  'skills-factory': {
    shape:'pennant', color:'#ffce6d',
    art:`<path d="M25 52V21h10l2 31Z" fill="${ceramic}"/><path d="M26 29h9" stroke="${orange}" stroke-width="4"/>
      <path d="M20 58V43l18-11v10l16-10v10l17-10v26Z" fill="${teal}"/>
      <path d="M26 48h6m5 0h6m6 0h6m5 0h6" stroke="${ceramic}" stroke-width="4"/>
      <g transform="translate(47 61) scale(.8)">${parcel}</g><path d="m49 22 5 4 9-9" stroke-width="3"/>`,
  },
}

// Warm windows, toy blocks and finished crates frame the OpenArm bench.
export function skillsLandscape(completed = false) {
  return `<svg class="skills-landscape" viewBox="0 0 380 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <rect width="380" height="150" fill="#599cac"/>
    <path d="M76 7h222v81H76Z" fill="#ffdfa0"/>
    <path d="M78 8h61L78 78Zm76 0h19l-68 79H86Zm69 0h44l-68 79h-44Z" fill="#ffedbf"/>
    <path d="M82 81V55h15V42h10v13h29V36h10v30h44V44l17 7V39l23 12V34l24 17h38v30Z" fill="#f0be7e"/>
    <path d="M76 0v90M128 0v90M182 0v90M239 0v90M298 0v90M71 41h224" stroke="#4e8893" stroke-width="5"/>
    <path d="M0 0h380v9H0Zm0 81h380v19H0Z" fill="#246178"/>
    <g fill="#255977">
      <path d="M78 0V91H0V0ZM302 0h78v91h-78Z"/>
      <g fill="#d29357"><path d="M2 18h30v21H2zm35 3h23v18H37zM8 55h28v25H8zm39 2h21v23H47zM320 18h26v21h-26zm33 3h27v18h-27zM310 50h30v30h-30zm37 10h29v20h-29z"/>
        <path d="M17 18v8m31-5v6M22 55v9m35-7v8m276-47v8m33-5v6m-41 23v10m37 0v8" fill="none" stroke="#ffe3a4" stroke-width="6"/></g>
      <path d="M0 39h78v6H0zm302 0h78v6h-78zM69 0h9v87h-9zm233 0h9v87h-9z" fill="#4697a8"/>
    </g>
    <path d="M0 91h380v59H0Z" fill="#efbd7e"/><path d="M0 126h380M0 105h380" stroke="#daa067" stroke-width="2"/>
    <path d="m91 96 215 1 45 43H36Z" fill="#25516b" stroke="#153e55" stroke-width="3"/>
    <path d="m78 106 239 1m-258 16h276M107 97l-37 42m65-42-20 42m45-42-10 42m45-42 3 42m37-42 9 42m27-42 23 42" stroke="#477d86" fill="none" stroke-width="1.5"/>
    <g stroke="${ink}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" fill="none">
      <ellipse cx="150" cy="115" rx="37" ry="6" fill="#163b50" stroke="none"/>
      <path d="M117 111v-5l8-4 2-18h22l3 18 8 4v6q-23 7-43-1Z" fill="${ceramic}"/>
      <path d="m124 102q12 4 27 0" stroke="${teal}" stroke-width="4"/>
      <path d="m125 84 6-18 23-34 14-5 50 13 14 9-2 14-11 3-10-13-42-8-15 25-5 17Z" fill="${ceramic}"/>
      <path d="M144 66l13-20m18-4 34 7" stroke="#b4c8bd" stroke-width="4"/>
      <path d="M184 36l-2 6m6-5-2 6" stroke="${orange}" stroke-width="3"/>
      <g fill="#334357"><circle cx="137" cy="81" r="13"/><circle cx="163" cy="36" r="11"/><circle cx="222" cy="54" r="9"/></g>
      <circle cx="137" cy="81" r="6" fill="${orange}"/><circle cx="163" cy="36" r="5" fill="${teal}"/>
      <circle cx="222" cy="54" r="3" fill="${ceramic}"/>
      <g transform="translate(224 73) scale(1.2)">${jaws}</g>
      <path d="M206 112l20-7 20 7-20 8Zm54 5 19-8 20 8-20 8Z" stroke="#e0ddad" stroke-dasharray="4 4" stroke-width="2"/>
      <g transform="translate(${completed ? '278 100' : '224 93'}) scale(1.16)">${parcel}</g>
      <g transform="translate(${completed ? '309 111' : '85 105'})">${parcel}</g>
      <path d="M17 92h22v23H17Z" fill="${teal}"/><path d="M14 92 28 76l14 16Z" fill="${orange}"/>
      <path d="m42 116 13-19 12 19Z" fill="${gold}"/><circle cx="337" cy="98" r="12" fill="${teal}"/>
      <path d="M270 74V51h14v23Z" fill="${ceramic}"/><circle cx="277" cy="52" r="7" fill="${completed ? '#a3e99b' : gold}"/>
      <path d="M271 77h12" stroke-width="5"/>
    </g>
  </svg>`
}
