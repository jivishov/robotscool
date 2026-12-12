// The expedition patches use the school map's existing stitched outlines.
const gold='#ffbe48', ivory='#fff5d8', ink='#16374f', coral='#ff7653', sea='#239eaa'
const ripple='<path d="M24 57q6-6 12 0t12 0 12 0 12 0M31 64q5-4 10 0t10 0 10 0" stroke="'+ivory+'" stroke-width="3"/>'
function badge(shape,color,art) { return {shape,color,art} }
export const reefPatches={
  'reef-power':badge('shield','#88deda',
    '<path d="M31 45h32l-3 10H34Z" fill="'+gold+'"/><rect x="36" y="33" width="22" height="12" rx="3" fill="'+ivory+'"/><path d="M47 32V21m-6 5q-6-5 0-11m12 11q6-5 0-11"/><circle cx="47" cy="21" r="3" fill="'+coral+'"/>'+ripple),
  'reef-plume':badge('seal','#81cbd7',
    '<g transform="rotate(22 47 44)"><path d="M36 25h20v33a10 10 0 0 1-20 0Z" fill="'+ivory+'"/><path d="M37 44q5-5 10 0t8 0v14a9 9 0 0 1-18 0Z" fill="'+gold+'"/><rect x="32" y="20" width="28" height="9" rx="2" fill="'+sea+'"/><path d="M50 35h5m-6 18h6m-5 6h5"/><circle cx="42" cy="49" r="1" fill="'+ink+'"/></g><path d="M29 28q-11 14-1 14t1-14Z" fill="'+ivory+'"/>'),
  'reef-net':badge('octagon','#f9ae85',
    '<path d="M26 28h43l-7 26q-15 20-29 0Z" fill="'+ivory+'"/><path d="m28 36 33 20M34 27l31 19M51 28l15 9M31 47l20 15M67 37 36 56M60 28 30 46M44 28 29 37M63 48 43 62" stroke-width="1.8"/><path d="M23 26h49" stroke-width="5"/>'+[27,40,53,66].map(x=>'<circle cx="'+x+'" cy="26" r="4.8" fill="'+gold+'"/>').join('')),
  'reef-light':badge('pennant','#ffe192',
    '<circle cx="47" cy="31" r="9" fill="'+coral+'"/><path d="M47 17v-2m0 31v-2M30 31h4m26 0h4m-27-9-3-3m23 21 3 3m-3-21 3-3M37 40l-3 3"/><path d="M23 53q11-13 24-1t24 0v9L47 73 23 61Z" fill="'+sea+'"/>'+ripple),
  'reef-filter':badge('orbit','#bbdfb3',
    '<path d="M25 28h45l-5 9-13 13v12l-11 5V50L28 37Z" fill="'+ivory+'"/><path d="M33 36h27M41 43h13" stroke="'+sea+'" stroke-width="4"/><rect x="22" y="23" width="50" height="8" rx="3" fill="'+gold+'"/><path d="M62 49q-12 15 0 15t0-15Z" fill="'+sea+'"/>'),
  'reef-sort':badge('seal','#86dcd1',
    '<path d="M24 45h21l-3 19H27Zm26 0h21l-3 19H53Z" fill="'+ivory+'"/><path d="M23 45h23v5H23Zm26 0h23v5H49Z" fill="'+gold+'"/><path d="M47 22v8H34v10m13-10h13v10m-31-5 5 5 5-5m16 0 5 5 5-5"/><path d="M29 57h9m18 0h9m-4-4v8"/>'),
  'reef-sound':badge('shield','#93c1e9',
    '<rect x="40" y="24" width="14" height="30" rx="7" fill="'+ivory+'"/><path d="M34 37a13 13 0 0 0 26 0M47 50v11m-9 1h18"/><path d="M40 37h14v6H40Z" fill="'+gold+'"/><path d="M33 33q-4-6 1-11m26 0q5 5 1 11M27 37q-7-10 0-18m40 0q7 8 0 18" stroke="'+ivory+'" stroke-width="3"/>'),
  'reef-return':badge('octagon','#ffab82',
    '<path d="m34 32 3-10h20l3 10" stroke-width="5"/><rect x="22" y="31" width="50" height="31" rx="5" fill="'+gold+'"/><path d="M23 41h48"/><path d="M29 31h5v31h-5zm31 0h5v31h-5z" fill="'+ivory+'"/><circle cx="47" cy="47" r="12" fill="'+sea+'"/><path d="m41 47 5 5 8-10" stroke="'+ivory+'" stroke-width="3.5"/>'),
}

function fish(x,y,size) {
  return '<g fill="#fff0b7" transform="translate('+x+' '+y+') scale('+size+')"><path d="M0 0q-11-11-24 0Q-11 12 0 0m-23 0-9-7v14Z"/><circle cx="-6" cy="-1" r="1.2" fill="'+ink+'"/></g>'
}
function fan(x,y,scale,color) {
  return '<g transform="translate('+x+' '+y+') scale('+scale+')" fill="none" stroke="'+color+'" stroke-linecap="round"><path d="M0 0v-48m0 35q-22-2-24-26m24 17q28-6 24-31" stroke-width="8"/><path d="M0-35q-16-5-14-23m14 14q10-5 10-17m8 30q20-8 17-21m-55 26q-18-7-17-22m5 12-10-2" stroke-width="4"/></g>'
}
export function reefLandscape(done=false) {
  return '<svg class="reef-landscape" viewBox="0 0 380 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
    '<rect width="380" height="150" fill="#148596"/><path d="M0 0h380v18q-83-14-182-2T0 15Z" fill="#49bdba"/><path d="M0 0h380v4q-91-4-176 3T0 4Z" fill="#a7efd7"/>' +
    '<path d="M105 0h24L37 122H0ZM152 0h63l-95 138H55ZM258 0h21l-77 120h-27Z" fill="#9ce7d8" opacity=".23"/>' +
    '<path d="M0 70q48-5 92 26Q240 126 283 84q42-25 97-20v86H0Z" fill="#106579"/>'+fan(57,111,.85,'#284f74')+fan(301,122,1.05,'#166476')+
    '<path d="M0 103q83-5 163 11t217-22v58H0Z" fill="#eab979"/><path d="M0 123q109-22 168-2t212-10v39H0Z" fill="#ffdda3"/>'+
    fish(131,37,.8)+fish(105,48,.61)+fish(89,30,.55)+fish(268,83,.58)+fish(289,70,.7)+
    '<g fill="none" stroke="#a4eee0" stroke-width="1.6"><circle cx="235" cy="27" r="3"/><circle cx="244" cy="17" r="5"/><circle cx="241" cy="35" r="1.5"/><circle cx="141" cy="78" r="4"/></g>'+
    '<g stroke="#17374e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+
    '<path d="M198 42Q176 20 207 0" fill="none"/><path d="M164 56h-21l-6 4v17l6 4h21m-13-21v18" fill="#4b7683"/>'+
    '<path d="M154 62q7-23 36-23h29q21 0 23 20v6q-2 24-22 24h-46q-20-3-20-27Z" fill="#ffbd4e"/>'+
    '<rect x="172" y="32" width="27" height="12" rx="5" fill="#f48250"/><path d="M161 73h66m-65 8h58" stroke="#c96537" stroke-width="4"/>'+
    '<circle cx="216" cy="62" r="23" fill="#eaf3da"/><circle cx="216" cy="62" r="17" fill="#154e68"/><path d="M206 58q2-8 11-7" stroke="#9eeadd" stroke-width="4" fill="none"/>'+
    '<path d="M179 86v8l-22 12-10-5-8 5m30-6-4 11 5 5m48-29 4 10 16 6 11-5 7 7m-22-4 1 9-6 5" stroke-width="5" fill="none"/>'+
    '<circle cx="177" cy="62" r="5" fill="'+(done?'#8fff9f':'#ff6d3c')+'"/><path d="M170 122h58l-3 13h-52Z" fill="#417684"/><rect x="187" y="109" width="25" height="15" rx="3" fill="'+(done?'#98ed8c':'#ffe181')+'"/></g>'+
    (done?'<path d="m193 116 5 4 8-8" fill="none" stroke="#154356" stroke-width="3"/>':'')+
    fan(51,145,1.52,'#fa734c')+fan(91,158,.89,'#fc9a59')+fan(339,155,1.45,'#8666ab')+fan(291,159,.75,'#e24f47')+
    '<path d="M0 123q62-4 110 27H0Zm380-5q-60 3-119 32h119Z" fill="#214c61"/></svg>'
}
