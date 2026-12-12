// Original embroidered landmarks for the fictional Ember Station expedition.
const cream = '#fff3d3', clay = '#ef936b', rust = '#c76651', plum = '#533a55', sky = '#a1c5c5'
const seismometer = `<path d="M32 56l-6 8m36-8 6 8m-21-4v10" stroke-width="4"/>
  <path d="M32 51H20v-8m42 8h12v-8" stroke-width="3.5"/>
  <path d="M28 42v12c0 10 38 10 38 0V42Z" fill="#f5b859"/>
  <path d="M34 48v9m8-8v10m10-10v10m8-11v9" stroke="#ac6934" stroke-width="1.8"/>
  <ellipse cx="47" cy="42" rx="19" ry="7" fill="${cream}"/>
  <ellipse cx="47" cy="42" rx="10" ry="3.5" fill="${plum}"/>
  <g fill="${clay}"><rect x="17" y="39" width="6" height="9" rx="2"/><rect x="71" y="39" width="6" height="9" rx="2"/></g>`
export const marsPatches = {
  'mars-carrier': {
    shape:'orbit', color:'#efa17f',
    art:`<circle cx="63" cy="24" r="5" fill="#ffdb8b"/>
      <path d="m18 58 12-10 10 6 11-12 22 13" fill="none" stroke="#a75f57" stroke-width="2"/>
      <path d="m43 34-9 31h25l-9-31Z" fill="${cream}"/><path d="m40 44 12 10-15 6 18 1" fill="none"/>
      <path d="M47 24v11" stroke-width="4"/><circle cx="47" cy="22" r="4" fill="${sky}"/>
      <path d="M38 18q-4 6 1 12m-7-17q-8 11 1 21m22-16q4 6-1 12" fill="none" stroke="${plum}" stroke-width="3"/>`,
  },
  'mars-horizon': {
    shape:'octagon',color:'#b7cbdc',
    art:`<path d="m17 51 15-10 11 8 13-7 17 7" fill="none" stroke="#798c9f"/>
      <path d="m28 29 11-3 12-7 7 4 10 1 4 26-44 7-5-21Z" fill="${cream}"/>
      <path d="m27 36 39-7 3 18-39 7Z" fill="${plum}"/><circle cx="47" cy="40" r="10" fill="#ffd087"/>
      <circle cx="47" cy="40" r="6" fill="#7599b7"/><path d="m42 60 9-1 3 7-17 1Z" fill="${clay}"/>
      <path d="M20 63h12m25 0h17" fill="none" stroke-dasharray="2 3"/>`,
  },
  'mars-seal': {
    shape:'shield',color:'#efc583',
    art:`<path d="m31 38 12-10 13 4 7 15-8 13-16 2-11-11Z" fill="${rust}"/>
      <path d="m34 47 9-6 9 9-6 6" fill="none" stroke="#f6bc94"/><path d="M20 24h54v8H24v21l-6-5Z" fill="${cream}"/>
      <path d="M56 30h12v13h-5v14l-6-3V41h-2Z" fill="${sky}"/>
      <path d="M28 25v4m8-4v5m8-5v4m8-4v5m8-5v4" fill="none" stroke-width="1.7"/>
      <path d="M32 65h26m-21-3-5 3 5 3m16-6 5 3-5 3" fill="none" stroke-width="2"/>`,
  },
  'mars-fan': {
    shape:'seal',color:'#d9bdd1',
    art:`<path d="m17 53 11-14 11 7 10-22 10 14 10-4 8 17-28 14Z" fill="${clay}"/>
      <path d="m31 46 12 9m5-26 4 14 8 5" fill="none" stroke="#a46160" stroke-width="2"/>
      <path d="m47 64-19-15m19 15-2-25m2 25 18-18" fill="none" stroke="${cream}" stroke-width="3"/>
      <g fill="#654a68"><circle cx="28" cy="49" r="2.7"/><circle cx="45" cy="39" r="2.7"/><circle cx="65" cy="46" r="2.7"/></g>
      <circle cx="47" cy="64" r="4" fill="${cream}"/><circle cx="30" cy="24" r="4" fill="#ffda86"/>`,
  },
  'mars-clearance': {
    shape:'pennant',color:'#e5ad8e',
    art:`<path d="m16 60 17-15 9 4 11-25 21 36Z" fill="${rust}"/>
      <path d="m53 24 7 31-9-7-9 1Z" fill="#f2b98f"/><path d="M22 43q18-32 43-17" fill="none" stroke="${cream}" stroke-width="4" stroke-dasharray="4 4"/>
      <path d="m62 20 7 9-11-1" fill="${cream}"/><path d="M25 64h42" stroke="${plum}"/>
      <circle cx="23" cy="43" r="3.5" fill="${sky}"/>`,
  },
  'mars-lift': {
    shape:'orbit',color:'#aad0c5',
    art:`<path d="M20 59q10-8 20-4l14-4 18 6" fill="none" stroke="#729b91"/>
      <path d="M32 27h23l4 8v19l-5 7H33l-6-7V35Z" fill="${cream}"/>
      <path d="M28 38h30v13H28Z" fill="${clay}"/><path d="M30 54h25m-19-30v-6h12v6" fill="none"/>
      <path d="M67 53V32m-6 7 6-7 6 7" fill="none" stroke="${plum}" stroke-width="3.5"/>
      <path d="M22 65h46" stroke-dasharray="3 4" stroke-width="2"/>`,
  },
  'mars-interlock': {
    shape:'octagon',color:'#cbb8db',
    art:`<path d="M21 22h11v12l-5 7 11 12-6 5-14-15 5-11Z" fill="${clay}"/>
      <path d="M71 22H60v12l5 7-11 12 6 5 14-15-5-11Z" fill="${clay}"/>
      <path d="m34 37 11-7 13 8v16l-13 7-11-8Z" fill="${cream}"/>
      <path d="m38 44 6 5 9-11" fill="none" stroke="#367762" stroke-width="3.7"/>
      <path d="M32 65h29" fill="none" stroke-dasharray="2 4"/>`,
  },
  'mars-return': {
    shape:'shield',color:'#edb979',
    art:`<path d="m21 47 24-12 24 9-3 13-22 7-20-7Z" fill="${sky}"/>
      <path d="m24 47 20 7 23-9m-23 9v9" fill="none"/><path d="M53 37V25l9-3" fill="none" stroke-width="4"/>
      <rect x="54" y="18" width="13" height="9" rx="2" fill="${cream}"/><circle cx="63" cy="22" r="1.8" fill="${plum}"/>
      <path d="m27 37 12-5 9 4-12 6Z" fill="${cream}"/><path d="m27 37 9 5 12-6v8l-12 5-9-4Z" fill="${clay}"/>
      <g fill="${plum}" stroke="${cream}" stroke-width="2"><circle cx="27" cy="58" r="5"/><circle cx="41" cy="63" r="5"/><circle cx="59" cy="59" r="5"/></g>
      <path d="m20 28 11-4m-9 9 8-3" fill="none" stroke-width="2"/>`,
  },
  'mars-openarm-sample': {
    shape:'seal', color:'#e7af95',
    art:`<ellipse cx="44" cy="66" rx="23" ry="4" fill="#bd7c70" stroke="none"/>
      <path d="M25 42v18c0 9 36 9 36 0V42Z" fill="${cream}"/>
      <path d="M25 46v8c0 8 36 8 36 0v-8" fill="${clay}"/>
      <ellipse cx="43" cy="42" rx="18" ry="6" fill="${plum}" stroke="${cream}" stroke-width="3"/>
      <path d="m36 30 4-9 10-2 6 8-5 9-10-1Z" fill="${rust}"/>
      <path d="m40 23 4 4 7-2" stroke="#ffd094" stroke-width="1.8"/>
      <path d="m65 19-8 6 3 7 7-3 4 5-10 6-6-6" fill="${sky}"/>
      <path d="M24 49h-5v9h7" stroke-width="3.3"/><path d="M69 46v12m-5-5 5 5 5-5" stroke-width="2.6"/>`,
  },
  'mars-openarm-sensor': {
    shape:'pennant', color:'#a5cecf',
    art:`<path d="M20 29h11l4-5 5 10 7-17 6 16 5-8 4 4h12" stroke="${plum}" stroke-width="3.1"/>` + seismometer,
  },
}

// The orbital track and rover view recur in the series picker and story page.
export function relayLandscape(landed = false) {
  return `<svg class="relay-landscape" viewBox="0 0 380 150" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
    <rect width="380" height="150" fill="#44314c"/>
    <path d="M-40 80Q96-20 400 28M-10 88Q160-10 407 40" fill="none" stroke="#aa8493" stroke-width=".9" opacity=".6"/>
    <g fill="#f4d7b2"><circle cx="40" cy="28" r="1.3"/><circle cx="137" cy="16" r="1.4"/><circle cx="194" cy="29" r="1.6"/><circle cx="335" cy="20" r="1.5"/><path d="m103 15 1.4 4 4 1.4-4 1.3-1.4 4-1.4-4-4-1.3 4-1.4Z"/></g>
    <circle cx="260" cy="60" r="33" fill="#ffd592"/><path d="M0 94 48 78l32 4 30-21 33 11 25-6 40 20 27-8 36 5 31-23 23 7 55-9v92H0Z" fill="#b57778"/>
    <path d="m0 100 36-12 44 5 31-24 11 8-15 13 40-11 31 15 48-4 30 10 36-13 40 3 48-17v77H0Z" fill="#d98d74"/>
    <path d="M0 128q79-41 151-18t144-5q41-14 85-7v52H0Z" fill="#efab7c"/>
    <path d="M0 140q66-33 123-20m29 13q34 10 57 6m68-21 24-6" stroke="#bc7c65" stroke-width="2" fill="none"/>
    <path d="M0 150q57-29 106-24t94 19" fill="#c77e65"/>
    ${landed ? `<g transform="translate(171 64)" stroke="#362d3e" fill="none" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="47" cy="65" rx="28" ry="9" fill="#b77263" stroke="${cream}"/>
      ${seismometer}
      <circle cx="47" cy="42" r="2.5" fill="#a5ee99" stroke="none"/>
    </g>` : ''}
    <g transform="translate(257 82)" stroke="#362d3e" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="m19 35-19 8m34-5-13 6" stroke="#9e6b61" opacity=".8"/>
      <path d="m14 22 25-11 26 8-24 13Z" fill="#fff0d0"/><path d="m14 22 27 10 24-13-4 13-20 10-25-9Z" fill="#82a5a2"/>
      <path d="m48 15-1-17 9-2" fill="none" stroke-width="4"/><rect x="48" y="-9" width="15" height="9" rx="2" fill="#f3dfb6"/><circle cx="58" cy="-5" r="2" fill="#48556a"/>
      <path d="m24 18-9-8 5-7 10 4" fill="none"/><path d="m13 8 10-6-2 8Z" fill="#e3c6b3"/>
      ${landed ? '<path d="m30 11 8-4 9 3v9l-9 5-8-4Z" fill="#e48c61"/>' : ''}
      <g fill="#42394a" stroke="#eadac2"><circle cx="21" cy="34" r="5"/><circle cx="38" cy="40" r="5"/><circle cx="56" cy="33" r="5"/></g>
    </g>
  </svg>`
}
