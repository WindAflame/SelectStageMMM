import { DEFAULT_THEME_ID, STAGE_THEMES } from './stageThemes.js'
import { isValidBossImage } from './bossCatalog.js'

// A "project" = a title + 9 bosses (8 robot masters + 1 final boss).
// It is serialized into a URL-safe code so it can be shared via a link.

export const BOSS_COUNT = 9
export const FINAL_INDEX = 8

const PALETTE = ['#e40058', '#fc7460', '#fcd800', '#00a800', '#3cbcfc', '#6844fc', '#d800cc', '#a0a0a0', '#f8f8f8']

export function emptyProject() {
  return {
    title: '',
    theme: DEFAULT_THEME_ID,
    bosses: Array.from({ length: BOSS_COUNT }, (_, i) => ({
      name: '',
      levelId: '',
      color: PALETTE[i],
      image: '',
    })),
  }
}

export const DEMO_PROJECT = {
  title: 'Démo POC',
  theme: DEFAULT_THEME_ID,
  bosses: [
    { name: 'Cut Man', levelId: '100001', color: '#e40058', image: 'cut-man' },
    { name: 'Bubble Man', levelId: '100002', color: '#00a800', image: 'bubble-man' },
    { name: 'Spark Man', levelId: '100003', color: '#fcd800', image: 'spark-man' },
    { name: 'Ring Man', levelId: '100004', color: '#fc7460', image: 'ring-man' },
    { name: 'Stone Man', levelId: '100005', color: '#a0a0a0', image: 'stone-man' },
    { name: 'Wind Man', levelId: '100006', color: '#3cbcfc', image: 'wind-man' },
    { name: 'Concrete Man', levelId: '100007', color: '#6844fc', image: 'concrete-man' },
    { name: 'Blast Man', levelId: '100008', color: '#0058f8', image: 'blast-man' },
    { name: 'Tengu Man', levelId: '100009', color: '#d800cc', image: 'tengu-man' },
  ],
}

function toBase64Url(str) {
  const bytes = new TextEncoder().encode(str)
  let bin = ''
  bytes.forEach((b) => (bin += String.fromCharCode(b)))
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(code) {
  const b64 = code.replace(/-/g, '+').replace(/_/g, '/')
  const bin = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4))
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)))
}

export function validateProject(project) {
  const errors = []
  if (!project || !Array.isArray(project.bosses) || project.bosses.length !== BOSS_COUNT) {
    return ['Le projet doit contenir exactement 9 boss.']
  }
  project.bosses.forEach((b, i) => {
    if (!String(b.name ?? '').trim()) errors.push(`Boss ${i + 1} : nom manquant.`)
    if (!/^\d+$/.test(String(b.levelId ?? '').trim())) errors.push(`Boss ${i + 1} : ID de level invalide (chiffres uniquement).`)
    if (!isValidBossImage(b.image)) errors.push(`Boss ${i + 1} : URL d’image invalide (http(s)://… .png ou .gif).`)
  })
  return errors
}

export function encodeProject(project) {
  const compact = {
    v: 1,
    t: project.title.trim(),
    s: project.theme,
    b: project.bosses.map((b) => [b.name.trim(), String(b.levelId).trim(), b.color, (b.image ?? '').trim()]),
  }
  return toBase64Url(JSON.stringify(compact))
}

/** Returns the project, or null if the code is invalid. */
export function decodeProject(code) {
  try {
    const raw = JSON.parse(fromBase64Url(code.trim()))
    if (raw?.v !== 1 || !Array.isArray(raw.b)) return null
    const project = {
      title: String(raw.t ?? ''),
      theme: STAGE_THEMES.some((t) => t.id === raw.s) ? raw.s : DEFAULT_THEME_ID,
      bosses: raw.b.map(([name, levelId, color, image = '']) => ({ name, levelId, color, image })),
    }
    return validateProject(project).length === 0 ? project : null
  } catch {
    return null
  }
}

/** Accepts either a raw project code or a full share link containing ?p=... */
export function extractProjectCode(input) {
  const text = input.trim()
  try {
    const url = new URL(text)
    return url.searchParams.get('p') ?? text
  } catch {
    return text
  }
}
