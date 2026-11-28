// Stage-select themes, one per mainline game (Mega Man 1 to 11).
//
// POC: each background is a CSS approximation (mock) of the game's select screen mood.
// TODO: set `image` to the real background taken from Mega Man Maker resources; it is drawn
// on top of `background` (kept as a fallback colour/pattern).
//
// Colours override the retro palette variables, so every retro component follows the theme:
//   frame -> --color-mm-cyan (frames, grid, labels)   title -> --color-mm-yellow
//   panel -> --color-mm-navy (popups background)       button -> --color-mm-blue

export const DEFAULT_THEME_ID = 'mm2'

const lines = (angle, color, size, gap) =>
  `repeating-linear-gradient(${angle}, ${color} 0 ${size}px, transparent ${size}px ${gap}px)`

export const STAGE_THEMES = [
  {
    id: 'mm1', label: 'Mega Man', year: 1987,
    background: `${lines('90deg', 'rgba(188,188,188,0.12)', 2, 32)}, ${lines('0deg', 'rgba(188,188,188,0.12)', 2, 32)}, #000`,
    frame: '#bcbcbc', title: '#fcfcfc', panel: '#000000', button: '#0070ec',
  },
  {
    id: 'mm2', label: 'Mega Man 2', year: 1988,
    background: `${lines('180deg', 'rgba(0,88,248,0.35)', 4, 12)}, #0b1546`,
    frame: '#3cbcfc', title: '#fcd800', panel: '#0b1546', button: '#0058f8',
  },
  {
    id: 'mm3', label: 'Mega Man 3', year: 1990,
    background: `${lines('90deg', 'rgba(0,120,248,0.45)', 1, 24)}, ${lines('0deg', 'rgba(0,120,248,0.45)', 1, 24)}, #000`,
    frame: '#0078f8', title: '#fcfcfc', panel: '#000818', button: '#0058f8',
  },
  {
    id: 'mm4', label: 'Mega Man 4', year: 1991,
    background: 'repeating-conic-gradient(#0000a8 0 25%, #0018d8 0 50%) 0 0 / 32px 32px',
    frame: '#fcfcfc', title: '#fcd800', panel: '#00007c', button: '#0018d8',
  },
  {
    id: 'mm5', label: 'Mega Man 5', year: 1992,
    background:
      'radial-gradient(circle, #fff 0 1px, transparent 1.5px) 0 0 / 48px 48px, radial-gradient(circle, rgba(255,255,255,0.6) 0 1px, transparent 1.5px) 24px 24px / 48px 48px, linear-gradient(#000820, #200050)',
    frame: '#f8b800', title: '#f8b800', panel: '#100030', button: '#6844fc',
  },
  {
    id: 'mm6', label: 'Mega Man 6', year: 1993,
    background: `${lines('45deg', 'rgba(168,16,0,0.35)', 6, 24)}, #000`,
    frame: '#d82800', title: '#fcfcfc', panel: '#200000', button: '#a81000',
  },
  {
    id: 'mm7', label: 'Mega Man 7', year: 1995,
    background: `${lines('180deg', 'rgba(255,255,255,0.08)', 2, 8)}, linear-gradient(#102080, #4888f0)`,
    frame: '#f8d830', title: '#f8f8f8', panel: '#102080', button: '#3060d0',
  },
  {
    id: 'mm8', label: 'Mega Man 8', year: 1996,
    background: 'radial-gradient(ellipse at 50% 130%, #30c0a0 0, #005060 35%, #001020 70%, #000 100%)',
    frame: '#a0f0f0', title: '#f8f8f8', panel: '#002030', button: '#008080',
  },
  {
    id: 'mm9', label: 'Mega Man 9', year: 2008,
    background: `${lines('90deg', 'rgba(60,188,252,0.18)', 4, 16)}, #001858`,
    frame: '#fcfcfc', title: '#3cbcfc', panel: '#001858', button: '#0058f8',
  },
  {
    id: 'mm10', label: 'Mega Man 10', year: 2010,
    background: 'repeating-conic-gradient(#202028 0 25%, #303848 0 50%) 0 0 / 40px 40px',
    frame: '#f87858', title: '#fcfcfc', panel: '#181820', button: '#d84020',
  },
  {
    id: 'mm11', label: 'Mega Man 11', year: 2018,
    background: `${lines('120deg', 'rgba(255,255,255,0.06)', 20, 60)}, linear-gradient(135deg, #3a0010, #c83000)`,
    frame: '#ffd000', title: '#ffffff', panel: '#2a0010', button: '#e04000',
  },
]

export function getStageTheme(id) {
  return STAGE_THEMES.find((t) => t.id === id) ?? STAGE_THEMES.find((t) => t.id === DEFAULT_THEME_ID)
}

/** Inline style for a container: background + retro palette overrides. */
export function stageThemeStyle(id) {
  const t = getStageTheme(id)
  return {
    background: t.image ? `url("${t.image}") center / cover no-repeat, ${t.background}` : t.background,
    '--color-mm-cyan': t.frame,
    '--color-mm-yellow': t.title,
    '--color-mm-navy': t.panel,
    '--color-mm-blue': t.button,
  }
}
