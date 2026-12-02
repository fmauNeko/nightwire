import { describe, expect, it } from 'vitest'
import { palette } from '../src/palette.ts'
import { evaluatePalette } from '../scripts/gate.ts'

describe('palette gate', () => {
  it('passes for the shipped palette', () => {
    expect(evaluatePalette(palette).failures).toEqual([])
  })

  it('fails a flavor whose accent drops below 4.5:1 on its surface', () => {
    const broken = { ...palette, nocturne: { ...palette.nocturne, indigo: palette.nocturne.surface1 } }
    const rules = evaluatePalette(broken).failures.map((f) => `${f.flavor}:${f.rule}:${f.pair}`)
    expect(rules).toContain('nocturne:accent-contrast:indigo/surface0')
  })

  it('fails a base that copies an identity reference', () => {
    const copied = { ...palette, abyss: { ...palette.abyss, base: '#1e1e2e' } }
    const pairs = evaluatePalette(copied).failures.map((f) => f.pair)
    expect(pairs).toContain('base/Catppuccin Mocha #1e1e2e')
  })
})
