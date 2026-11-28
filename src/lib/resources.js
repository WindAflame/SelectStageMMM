// Visual resources for the select screen.
//
// POC: everything is generated locally (SVG placeholders).
// TODO: replace these functions with real Mega Man Maker resources
// (boss mugshots, stage-select backgrounds, frames). Keep the same signatures so
// components don't need to change.

import { getCatalogBoss } from './bossCatalog.js'

function svgDataUri(svg) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

function initials(name) {
  return name
    .replace(/\bman\b/i, '')
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || '?'
}

/**
 * Boss portrait URL: catalog artwork (MMM wiki), a custom png/gif URL, or the generated mock.
 * TODO: switch catalog entries to MMM in-game resources when available.
 */
export function getBossPortrait(boss) {
  if (boss.image) return getCatalogBoss(boss.image)?.image ?? boss.image
  return getMockPortrait(boss)
}

/** Mock boss portrait: a pixel-ish helmet in the boss color with its initials. */
export function getMockPortrait(boss) {
  const c = boss.color || '#a0a0a0'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges">
    <rect width="32" height="32" fill="#000"/>
    <rect x="6" y="5" width="20" height="14" fill="${c}"/>
    <rect x="4" y="9" width="4" height="10" fill="${c}"/>
    <rect x="24" y="9" width="4" height="10" fill="${c}"/>
    <rect x="9" y="14" width="14" height="12" fill="#fcd8a8"/>
    <rect x="11" y="17" width="3" height="4" fill="#fff"/><rect x="12" y="18" width="2" height="3" fill="#000"/>
    <rect x="18" y="17" width="3" height="4" fill="#fff"/><rect x="18" y="18" width="2" height="3" fill="#000"/>
    <rect x="13" y="23" width="6" height="1" fill="#000"/>
    <text x="16" y="13" font-family="monospace" font-size="6" font-weight="bold" text-anchor="middle" fill="#000">${initials(boss.name)}</text>
  </svg>`
  return svgDataUri(svg)
}

/** Mock portrait for the locked center slot. */
export function getLockedPortrait() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges">
    <rect width="32" height="32" fill="#111"/>
    <text x="16" y="21" font-family="monospace" font-size="14" font-weight="bold" text-anchor="middle" fill="#555">?</text>
  </svg>`
  return svgDataUri(svg)
}

// Select-screen backgrounds: see stageThemes.js (one theme per game, MM1 to MM11).
export { STAGE_THEMES, getStageTheme, stageThemeStyle } from './stageThemes.js'
