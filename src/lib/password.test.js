import { describe, expect, it } from 'vitest'
import { ALL_DEFEATED, decodePassword, encodePassword, projectSeed } from './password.js'
import { DEMO_PROJECT, decodeProject, encodeProject, extractProjectCode } from './project.js'

describe('password', () => {
  const seed = projectSeed(DEMO_PROJECT)

  it('round-trips every completion state', () => {
    for (let mask = 0; mask <= ALL_DEFEATED; mask++) {
      const lit = encodePassword(mask, seed)
      expect(lit.size).toBe(9)
      expect(decodePassword(lit, seed)).toBe(mask)
    }
  })

  it('rejects grids from another project or tampered grids', () => {
    const lit = encodePassword(0b1010_1010, seed)
    expect(decodePassword(lit, seed + 1)).toBeNull()
    const tampered = new Set(lit)
    tampered.delete([...lit][0])
    expect(decodePassword(tampered, seed)).toBeNull()
    expect(decodePassword(new Set(), seed)).toBeNull()
  })
})

describe('project code', () => {
  it('round-trips, including unicode and share links', () => {
    const code = encodeProject({ ...DEMO_PROJECT, title: 'Défi ⚡' })
    expect(decodeProject(code).title).toBe('Défi ⚡')
    expect(extractProjectCode(`http://localhost:5173/select?p=${code}`)).toBe(code)
  })

  it('rejects garbage', () => {
    expect(decodeProject('not-a-code')).toBeNull()
  })
})

describe('project theme', () => {
  it('keeps the chosen theme and falls back to the default for old/unknown codes', () => {
    expect(decodeProject(encodeProject({ ...DEMO_PROJECT, theme: 'mm11' })).theme).toBe('mm11')
    expect(decodeProject(encodeProject({ ...DEMO_PROJECT, theme: 'mm99' })).theme).toBe('mm2')
  })
})

describe('boss images', () => {
  it('round-trips catalog ids and custom URLs, and rejects bad values', () => {
    const bosses = DEMO_PROJECT.bosses.map((b, i) => (i === 0 ? { ...b, image: 'https://example.com/boss.gif' } : b))
    const decoded = decodeProject(encodeProject({ ...DEMO_PROJECT, bosses }))
    expect(decoded.bosses[0].image).toBe('https://example.com/boss.gif')
    expect(decoded.bosses[1].image).toBe('bubble-man')
    const bad = DEMO_PROJECT.bosses.map((b, i) => (i === 0 ? { ...b, image: 'javascript:alert(1)' } : b))
    expect(decodeProject(encodeProject({ ...DEMO_PROJECT, bosses: bad }))).toBeNull()
  })

  it('every demo boss image exists in the catalog', async () => {
    const { getCatalogBoss } = await import('./bossCatalog.js')
    for (const b of DEMO_PROJECT.bosses) expect(getCatalogBoss(b.image)).not.toBeNull()
  })
})
