// Mega Man 2/3 style password: a 5x5 grid (rows A-E, columns 1-5) with red dots.
//
// Each of the 8 robot masters owns two cells: one lit when "alive", one when "defeated".
// A 9th checksum dot is placed among the remaining 9 cells, so random grids are rejected.
// The cell layout is shuffled with a seed derived from the project's level IDs, which makes
// a password specific to one project.

export const GRID_ROWS = ['A', 'B', 'C', 'D', 'E']
export const GRID_COLS = [1, 2, 3, 4, 5]
export const CELL_COUNT = 25
const ROBOT_MASTERS = 8

function fnv1a(str) {
  let h = 0x811c9dc5
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

function mulberry32(seed) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function projectSeed(project) {
  return fnv1a(project.bosses.map((b) => b.levelId).join('|'))
}

function layout(seed) {
  const rand = mulberry32(seed)
  const cells = Array.from({ length: CELL_COUNT }, (_, i) => i)
  for (let i = cells.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[cells[i], cells[j]] = [cells[j], cells[i]]
  }
  return {
    pairs: Array.from({ length: ROBOT_MASTERS }, (_, i) => ({ alive: cells[2 * i], defeated: cells[2 * i + 1] })),
    checksumCells: cells.slice(2 * ROBOT_MASTERS),
  }
}

function checksumIndex(mask, seed) {
  return (Math.imul(mask + 1, 2654435761) ^ seed) >>> 0
}

/** mask: 8-bit integer, bit i set = robot master i defeated. Returns a Set of lit cell indices. */
export function encodePassword(mask, seed) {
  const { pairs, checksumCells } = layout(seed)
  const lit = new Set()
  pairs.forEach((p, i) => lit.add(mask & (1 << i) ? p.defeated : p.alive))
  lit.add(checksumCells[checksumIndex(mask, seed) % checksumCells.length])
  return lit
}

/** Returns the 8-bit mask, or null if the grid is not a valid password for this seed. */
export function decodePassword(litCells, seed) {
  const lit = new Set(litCells)
  if (lit.size !== ROBOT_MASTERS + 1) return null
  const { pairs } = layout(seed)
  let mask = 0
  for (let i = 0; i < pairs.length; i++) {
    const a = lit.has(pairs[i].alive)
    const d = lit.has(pairs[i].defeated)
    if (a === d) return null
    if (d) mask |= 1 << i
  }
  const expected = encodePassword(mask, seed)
  for (const c of lit) if (!expected.has(c)) return null
  return mask
}

export const ALL_DEFEATED = (1 << ROBOT_MASTERS) - 1

export function cellLabel(index) {
  return `${GRID_ROWS[Math.floor(index / 5)]}${GRID_COLS[index % 5]}`
}
