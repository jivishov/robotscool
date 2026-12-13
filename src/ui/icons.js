// A compact, shared stroke grid for the workbench controls.
const paths = {
  bench: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
  map: '<circle cx="5" cy="6" r="2.4"/><circle cx="19" cy="18" r="2.4"/><path d="M8 6h6a4 4 0 0 1 0 8h-3a2 2 0 0 0 0 4h5"/>',
  guide: '<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1Zm9 1v14"/>',
  flag: '<path d="M5 21V4c4-3 8 3 14 0v10c-6 3-10-3-14 0"/>',
  sliders: '<path d="M3 7h6m4 0h8M3 17h11m4 0h3"/><circle cx="11" cy="7" r="2.2"/><circle cx="16" cy="17" r="2.2"/>',
  code: '<path d="m7 7-5 5 5 5m10-10 5 5-5 5m-3-15-4 20"/>',
  orbit: '<circle cx="12" cy="12" r="2.2"/><ellipse cx="12" cy="12" rx="11" ry="5" transform="rotate(-30 12 12)"/>',
  cube: '<path d="m12 2 9 5v10l-9 5-9-5V7Zm0 10 9-5m-9 5v10m0-10L3 7"/>',
  focus: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5"/><circle cx="12" cy="12" r="3.2"/>',
  expand: '<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',
  minimize: '<path d="M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6"/>',
  top: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="m8 13 4-4 4 4"/>',
  rover: '<path d="M3 15h18l-2-6h-7l-2 3H4ZM15 9V5l4-2"/><circle cx="6" cy="17" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
  pair: '<rect x="9" y="3" width="6" height="3" rx="1"/><path d="M12 6v15m-3 0h6M10 9H5l-3 4 4 3m8-7h5l3 4-4 3M5 18l1-2 2 .5M19 18l-1-2-2 .5"/>',
  arm: '<path d="M2 20h10m-7-1 2-6 8-6 3 3m0 0 3-1m-3 1 1 3"/><circle cx="7" cy="13" r="2.3"/><circle cx="15" cy="7" r="2"/>',
  forward: '<path d="M12 20V4m-6 6 6-6 6 6"/>',
  reverse: '<path d="M12 4v16m-6-6 6 6 6-6"/>',
  steerLeft: '<path d="M18 20v-6a6 6 0 0 0-6-6H4m5-5L4 8l5 5"/>',
  steerRight: '<path d="M6 20v-6a6 6 0 0 1 6-6h8m-5-5 5 5-5 5"/>',
  park: '<path d="m8 2-6 6v8l6 6h8l6-6V8l-6-6Z"/><path d="M10 17V7h3a3 3 0 1 1 0 6h-3"/>',
  bulb: '<path d="M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9Zm1 4h4"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  reset: '<path d="M3 5v5h5M4 10a8 8 0 1 1 0 5"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  run: '<path d="m7 4 13 8-13 8Z" fill="currentColor" stroke="none"/>',
  stop: '<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor" stroke="none"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',
  save: '<path d="M4 4h13l3 3v13H4Z"/><path d="M8 4v6h8V4m-9 16v-6h10v6"/>',
  prompt: '<path d="m4 6 6 6-6 6m9 0h7"/>',
  minus: '<path d="M5 12h14"/>',
  plus: '<path d="M5 12h14m-7-7v14"/>',
  undo: '<path d="M8 4 3 9l5 5m-4-5h9a7 7 0 0 1 0 14"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.5"/>',
  alert: '<path d="m12 3 10 17H2Z"/><path d="M12 9v5m0 3v.2"/>',
}
export function icon(name, size = 18) {
  return '<svg aria-hidden="true" focusable="false" width="' + size + '" height="' + size +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
    (paths[name] || '') + '</svg>'
}
