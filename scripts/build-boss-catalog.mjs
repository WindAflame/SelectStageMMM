// Builds src/data/bossCatalog.json: the Robot Masters available in Mega Man Maker, with an
// image hosted on the official Mega Man Maker wiki (https://wiki.megamanmaker.com).
//
// Images are NOT copied into this repo: the catalog only stores links to the wiki.
// Mega Man artwork is (C) Capcom.
//
// Usage: node scripts/build-boss-catalog.mjs

import { writeFile } from 'node:fs/promises'

const WIKI = 'https://wiki.megamanmaker.com'

// Robot Masters present in Mega Man Maker, per game (from the wiki "Bosses" page).
const GAMES = {
  mm1: ['Cut Man', 'Guts Man', 'Ice Man', 'Bomb Man', 'Fire Man', 'Time Man'],
  mm2: ['Bubble Man', 'Air Man', 'Quick Man', 'Wood Man', 'Crash Man', 'Metal Man'],
  mm3: ['Spark Man', 'Snake Man', 'Top Man', 'Shadow Man', 'Magnet Man', 'Hard Man'],
  mm4: ['Ring Man', 'Skull Man', 'Toad Man', 'Pharaoh Man'],
  mm5: ['Stone Man', 'Crystal Man', 'Napalm Man', 'Charge Man'],
  mm6: ['Wind Man', 'Flame Man', 'Knight Man', 'Yamato Man', 'Plant Man'],
  mm7: ['Spring Man', 'Freeze Man', 'Shade Man', 'Burst Man'],
  mm8: ['Grenade Man', 'Astro Man', 'Tengu Man'],
  mm9: ['Concrete Man', 'Jewel Man', 'Hornet Man', 'Galaxy Man', 'Splash Woman', 'Tornado Man'],
  mm10: ['Sheep Man', 'Pump Man', 'Strike Man', 'Nitro Man'],
  mm11: ['Blast Man', 'Bounce Man', 'Fuse Man'],
  mmb: ['Cold Man', 'Burner Man', 'Pirate Man'],
}

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"')
const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function fetchText(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'select-stage-wrapper catalog builder' } })
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  return res.text()
}

const PLACEHOLDERS = /Imageneeded|IconIncomplete|SourceNeeded/i

/** Picks the boss artwork shown on its wiki page; prefers the existing 2x thumbnail. */
function pickArtwork(html) {
  const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]).filter((t) => !PLACEHOLDERS.test(t))
  const attr = (tag, name) => decode(tag.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? '')
  const art =
    imgs.find((t) => /artwork/i.test(attr(t, 'alt'))) ??
    imgs.find((t) => /\/images\/(thumb\/)?.\/..\/[A-Za-z]+\.png/.test(attr(t, 'src')) && Number(attr(t, 'width')) >= 60)
  if (!art) return null
  const twoX = attr(art, 'srcset').match(/(\S+)\s+2x/)?.[1]
  return WIKI + (twoX || attr(art, 'src'))
}

/**
 * Fallback when the page shows no artwork: the "<Name>.png" file (full size, the wiki
 * does not generate thumbnails on demand). Returns { url, size } or null.
 */
async function fileArtwork(name) {
  const compact = name.replace(/ /g, '')
  const candidates = [compact, compact[0] + compact.slice(1).toLowerCase()].map((n) => `File:${n}.png`)
  const api = `${WIKI}/api.php?action=query&prop=imageinfo&iiprop=url|size&format=json&titles=${encodeURIComponent(candidates.join('|'))}`
  const pages = Object.values(JSON.parse(await fetchText(api)).query.pages)
  const info = pages.find((p) => p.imageinfo)?.imageinfo[0]
  return info ? { url: info.url, size: info.size } : null
}

const catalog = []
for (const [game, names] of Object.entries(GAMES)) {
  for (const name of names) {
    const page = `${WIKI}/index.php/${encodeURIComponent(name.replace(/ /g, '_'))}`
    let image = pickArtwork(await fetchText(page))
    if (!image) {
      const file = await fileArtwork(name)
      if (file) console.warn(`~ ${name}: full-size file used (${Math.round(file.size / 1024)} KB)`)
      image = file?.url
    }
    if (!image) console.warn(`! no image for ${name}`)
    else catalog.push({ id: slug(name), name, game, image, source: page })
    await sleep(300)
  }
}

await writeFile(new URL('../src/data/bossCatalog.json', import.meta.url), JSON.stringify(catalog, null, 2) + '\n')
console.log(`${catalog.length} bosses written`)
