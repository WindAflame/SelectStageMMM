// Boss images proposed on the "Create" page: Robot Masters available in Mega Man Maker, with artwork
// linked from the official Mega Man Maker wiki (not copied into this repo, (C) Capcom).
// Regenerate the data with: node scripts/build-boss-catalog.mjs
import catalog from '../data/bossCatalog.json'

export const BOSS_CATALOG = catalog

export const CATALOG_GAMES = [
  { id: 'mm1', label: 'MM1' }, { id: 'mm2', label: 'MM2' }, { id: 'mm3', label: 'MM3' },
  { id: 'mm4', label: 'MM4' }, { id: 'mm5', label: 'MM5' }, { id: 'mm6', label: 'MM6' },
  { id: 'mm7', label: 'MM7' }, { id: 'mm8', label: 'MM8' }, { id: 'mm9', label: 'MM9' },
  { id: 'mm10', label: 'MM10' }, { id: 'mm11', label: 'MM11' }, { id: 'mmb', label: 'MM&B' },
]

export const IMAGE_CREDIT = 'Artwork: Mega Man Maker wiki — © Capcom'

export function getCatalogBoss(id) {
  return BOSS_CATALOG.find((b) => b.id === id) ?? null
}

/** A boss image is '' (none), a catalog id, or an http(s) URL to a png/gif. */
export function isValidBossImage(image) {
  if (!image) return true
  if (getCatalogBoss(image)) return true
  return /^https?:\/\/\S+$/i.test(image)
}
