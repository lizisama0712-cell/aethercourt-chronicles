const lines = {
  back: 'M20 12H4m7-7-7 7 7 7',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  left: 'm15 5-7 7 7 7',
  right: 'm9 5 7 7-7 7',
  down: 'm5 9 7 7 7-7',
  up: 'm5 15 7-7 7 7',
  play: 'm6 3 14 9L6 21z',
  more: 'M4 12h.1m7.9 0h.1m7.9 0h.1',
  check: 'm4 12 5 5L20 6',
  close: 'M5 5l14 14M19 5 5 19',
  plus: 'M4 12h16M12 4v16',
  minus: 'M4 12h16',
  pause: 'M8 5v14m8-14v14',
  book: 'M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4Q17 2 12 6v15M5 8l4 1m6 0 4-1',
  feather: 'M2 22 15 9m-9 9 1-7 8-8 6-1-1 7-3 3h-4l2 2-4 3z',
  star: 'm12 2 2.8 6.5L22 10l-5.3 4.8 1.5 7.2-6.2-3.7L5.8 22l1.5-7.2L2 10l7.2-1.5Z',
  spark: 'm12 2 2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3Z',
  home: 'M2 11 12 2l10 9M5 10v11h14V10M10 21v-7h4v7',
  eye: 'M2 12Q12-3 22 12 12 27 2 12ZM8.6 12a3.4 3.4 0 1 0 6.8 0 3.4 3.4 0 1 0-6.8 0',
  people:
    'M4 9a4 4 0 1 0 8 0 4 4 0 1 0-8 0M1 21a7 7 0 0 1 14 0M15 5a4 4 0 0 1 0 8m2 2a7 7 0 0 1 5 6',
  cards: 'm9 3 12 3-4 16L5 19zM6 5l-4 2 1 9m10-7 2 4-3 2-2-4z',
  clock: 'M12 3a9 9 0 1 1-.01 0ZM12 6v6l4 2',
  settings:
    'M10 2h4l.7 2.6 2 .9L19 4l2.5 3.5-1.7 2 .3 2.1 2.2 1.5-1.3 4-2.7-.1-1.5 1.5-.2 2.8-4.1.9-1.4-2.3-2.1-.4-2.2 1.3-3-2.9 1.2-2.4-.7-2-2.5-1 .4-4 2.6-.5L6 6.3l-.6-2.6L9 2.2zM8.5 12a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0',
  save: 'M4 3h13l4 4v14H3V3zM8 3v6h8V3M7 21v-8h10v8',
  lock: 'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 4v3',
  map: 'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17M15 5v17',
  info: 'M12 3a9 9 0 1 1-.01 0ZM12 11v6m0-10v.4',
  search: 'M3 10a7 7 0 1 1 14 0 7 7 0 1 1-14 0M15 15l6 6',
  heart: 'M12 21C-8 7 7-1 12 7 17-1 32 7 12 21Z',
  flag: 'M5 22V3q4-2 8 0t7 0v10q-3 2-7 0t-8 0',
  refresh: 'M21 5v5h-5M3 19v-5h5M4 9a8 8 0 0 1 16.5 0M20 15a8.5 8.5 0 0 1-16.5 0',
  send: 'm2 11 20-9-8 20-3-8zM11 14 22 2',
  volume: 'M3 9h4l6-5v16l-6-5H3ZM16 8q4 4 0 8m3-11q6 7 0 14',
  muted: 'M3 9h4l6-5v16l-6-5H3ZM17 9l5 6m0-6-5 6',
  scale: 'M12 2v18m-6 1h12M3 6h18M5 6 1.5 15h7L5 6Zm14 0-3.5 9h7L19 6Z',
  shield: 'm12 2 9 4c0 9-3 13-9 16-6-3-9-7-9-16Z',
  bolt: 'M14 2 4 14h7l-1 8 10-12h-7Z',
  archive: 'M2 4h20v4H2ZM4 8v13h16V8m-11 4h6',
  moon: 'M20 15A9 9 0 0 1 9 4 9 9 0 1 0 20 15Z',
  coin: 'M12 3a9 9 0 1 1-.01 0ZM12 7l4 5-4 5-4-5Z',
  expand: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  music:
    'M9 18V5l12-3v13M9 9l12-3M9 18a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0M21 15a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0',
  gate: 'M2 21h20M5 21V10q0-5 7-8 7 3 7 8v11m-10 0V11l3-4 3 4v10',
  compass: 'M12 3a9 9 0 1 1-.01 0ZM17 7l-3 7-7 3 3-7ZM12 2V1m0 21v1M1 12h1m20 0h1',
  layers: 'm12 2 10 6-10 6L2 8zm-10 11 10 6 10-6M3 18l9 5 9-5',
  download: 'M12 2v13m-6-6 6 6 6-6M3 16v5h18v-5',
  upload: 'M12 16V3m-6 6 6-6 6 6M3 16v5h18v-5',
  city: 'M2 21h20M4 21V10l4-3v14m0 0V6l5-4v19m0 0V9l6 2v10M16 14h.1m0 3h.1',
  repeat: 'M12 12c6-10 10-6 10 0s-4 10-10 0S2 6 2 12s4 10 10 0',
  chip: 'M3 5h18v14H3zM7 9h10m-10 3h6m-6 3h4',
  sound: 'M3 10v4m4-9v14m5-17v20m5-16v12m4-9v6',
}
export const icon = (name, size = 18) =>
  '<svg class="ico" width="' +
  size +
  '" height="' +
  size +
  '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' +
  (name === 'more' ? 3.5 : 1.6) +
  '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
  (lines[name] || lines.spark) +
  '"/></svg>'
