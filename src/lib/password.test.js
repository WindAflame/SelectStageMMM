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
