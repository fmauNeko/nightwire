import { spawnSync } from 'node:child_process'
import { describe, expect, it } from 'vitest'
import { evaluatePalette } from '../scripts/gate.ts'
import { flavorNames, palette } from '../src/palette.ts'
import { badPalette } from './bad-palette.ts'

describe('palette gate', () => {
  it('passes for the shipped palette', () => {
    expect(evaluatePalette(palette).failures).toEqual([])
  })

  it('reports the exact rule names for the bad flavor, including separate distance rules', () => {
    const { failures } = evaluatePalette(badPalette)
    expect([...new Set(failures.map(({ flavor }) => flavor))]).toEqual(['nocturne'])
    expect([...new Set(failures.map(({ rule }) => rule))].sort()).toEqual([
      'accent-contrast',
      'accent-distance',
      'identity',
      'onAccent-contrast',
      'overlay0-contrast',
      'overlay1-contrast',
      'overlay2-contrast',
      'subtext0-contrast',
      'subtext1-contrast',
      'text-contrast',
    ])
    expect(failures).toContainEqual({
      flavor: 'nocturne',
      rule: 'identity',
      pair: 'base/Catppuccin Mocha #1e1e2e',
      actual: 0,
      minimum: 0.03,
    })
    expect(failures).toContainEqual({
      flavor: 'nocturne',
      rule: 'accent-distance',
      pair: 'iris/flux',
      actual: 0,
      minimum: 0.06,
    })
    expect(failures).toContainEqual({
      flavor: 'nocturne',
      rule: 'onAccent-contrast',
      pair: 'onAccent/indigo',
      actual: 1,
      minimum: 4.5,
    })
  })

  it.each([
    [
      'text',
      [
        ['crust', 7],
        ['mantle', 7],
        ['base', 7],
        ['surface0', 7],
        ['surface1', 4.5],
        ['surface2', 4.5],
      ],
    ],
    [
      'subtext1',
      [
        ['crust', 4.5],
        ['mantle', 4.5],
        ['base', 4.5],
        ['surface0', 4.5],
      ],
    ],
    [
      'subtext0',
      [
        ['crust', 4.5],
        ['mantle', 4.5],
        ['base', 4.5],
      ],
    ],
    ['overlay2', [['base', 3]]],
    [
      'overlay1',
      [
        ['base', 3],
        ['mantle', 3],
      ],
    ],
    ['overlay0', [['base', 1.4]]],
    [
      'indigo',
      [
        ['crust', 4.5],
        ['mantle', 4.5],
        ['base', 4.5],
        ['surface0', 4.5],
      ],
    ],
  ] as const)('reports every failing %s background pair at its required ratio', (name, pairs) => {
    const { failures } = evaluatePalette(badPalette)
    expect(
      failures
        .filter(({ pair }) => pair.startsWith(`${name}/`))
        .map(({ pair, minimum }) => [pair, minimum])
        .sort(),
    ).toEqual(pairs.map(([background, minimum]) => [`${name}/${background}`, minimum]).sort())
  })

  it('reports near-reference bases as advisories without failing them', () => {
    const { advisories, failures } = evaluatePalette(palette)
    expect(advisories).toContainEqual(
      expect.objectContaining({
        flavor: 'abyss',
        rule: 'identity',
        pair: 'base/Static Bloom Blackout #060910',
        minimum: 0.045,
      }),
    )
    expect(failures.some(({ rule }) => rule === 'identity')).toBe(false)
  })

  it('leaves the inputs untouched and reports signed informational APCA', () => {
    const candidate = structuredClone(palette)
    const { rows } = evaluatePalette(candidate)
    expect(candidate).toEqual(palette)
    expect(rows).toHaveLength(96)
    expect(
      rows.find(({ flavor, name }) => flavor === 'nocturne' && name === 'text')?.lc,
    ).toBeLessThan(0)
    expect(
      rows.find(({ flavor, name }) => flavor === 'lumen' && name === 'text')?.lc,
    ).toBeGreaterThan(0)
  })
})

describe('check CLI', () => {
  const cwd = new URL('..', import.meta.url)

  it('exits 0 and prints every frozen flavor table and its advisories', () => {
    const result = spawnSync(process.execPath, ['scripts/check.ts'], {
      cwd,
      encoding: 'utf8',
      timeout: 5000,
    })
    expect(result.status, result.error?.message ?? result.stderr).toBe(0)
    expect(result.stdout).toMatch(/advisories \(\d+\)/)
    expect(result.stdout).toContain('PASS:')
    for (const flavor of flavorNames) expect(result.stdout).toContain(`\n${flavor}\nname`)
  })

  it('exits 1 and prints contrast and identity findings for a proposed palette', () => {
    const result = spawnSync(process.execPath, ['scripts/check.ts', '--stdin'], {
      cwd,
      input: JSON.stringify(badPalette),
      encoding: 'utf8',
      timeout: 5000,
    })
    expect(result.status, result.error?.message ?? result.stderr).toBe(1)
    expect(result.stderr).toMatch(/nocturne\s+identity\s+base\/Catppuccin Mocha #1e1e2e/)
    expect(result.stderr).toMatch(/nocturne\s+text-contrast\s+text\/base/)
  })
})
