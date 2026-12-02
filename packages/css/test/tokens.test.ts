import { accentNames, flavorMeta, flavorNames, palette, semanticRoles } from '@nightwire/palette'
import { describe, expect, it } from 'vitest'
import { cascade, find, read, resolve, rules } from './helpers.ts'

const tokens = rules(read('tokens.css'))
const INTENTS = ['primary', 'secondary', 'tertiary', 'info', 'success', 'warning', 'danger']
const names = (prefix: string, steps: string) => steps.split(' ').map((s) => `--nw-${prefix}-${s}`)

describe('palette', () => {
  it.each(flavorNames)('the %s block carries all 24 colors in the theme layer', (flavor) => {
    const block = tokens.find((rule) =>
      rule.selector.split(', ').includes(`[data-flavor="${flavor}"]`),
    )
    expect(block?.context).toEqual(['@layer theme'])
    for (const [name, hex] of Object.entries(palette[flavor]))
      expect(block?.declarations[`--nw-${name}`], name).toBe(hex)
  })
})

describe('semantic roles', () => {
  it.each(flavorNames)('resolve to the %s palette', (flavor) => {
    const vars = cascade(tokens, { flavor })
    for (const [role, color] of Object.entries(semanticRoles))
      expect(resolve(vars, `--nw-${role}`), role).toBe(palette[flavor][color])
  })

  it.each(flavorNames)('give every intent an on-color and a 16%% soft tint in %s', (flavor) => {
    const vars = cascade(tokens, { flavor })
    const onAccent = palette[flavor][flavorMeta[flavor].dark ? 'crust' : 'base']
    for (const intent of INTENTS) {
      expect(resolve(vars, `--nw-on-${intent}`), intent).toBe(onAccent)
      expect(vars[`--nw-${intent}-soft`], intent).toBe(
        `color-mix(in oklab, var(--nw-${intent}) 16%, transparent)`,
      )
    }
  })

  it('data-accent re-points primary and the focus ring, and leaves the link color alone', () => {
    for (const flavor of flavorNames)
      for (const accent of accentNames) {
        const vars = cascade(tokens, { flavor, accent })
        expect(resolve(vars, '--nw-primary'), `${flavor}/${accent}`).toBe(palette[flavor][accent])
        expect(resolve(vars, '--nw-ring'), `${flavor}/${accent}`).toBe(palette[flavor][accent])
        expect(resolve(vars, '--nw-link'), `${flavor}/${accent}`).toBe(palette[flavor].iris)
      }
  })

  it('sets the soft ink of each flavor', () => {
    const ink = (flavor: string) => cascade(tokens, { flavor })['--nw-soft-ink']
    expect(flavorNames.map(ink)).toEqual(['100%', '90%', '75%', '70%'])
    expect(cascade(tokens)['--nw-soft-ink']).toBe('90%')
  })
})

describe('scale tokens', () => {
  const root = find(tokens, ':root')?.declarations ?? {}

  it('are exactly the documented names on :root', () => {
    expect(Object.keys(root).sort()).toEqual(
      [
        ...names('font', 'display sans mono'),
        ...names('text', '2xs xs sm base lg xl 2xl 3xl 4xl 5xl 6xl 7xl'),
        ...names('leading', 'none tight snug normal relaxed'),
        ...names('tracking', 'tighter tight normal wide wider widest'),
        ...names('space', '0 px 0-5 1 1-5 2 2-5 3 4 5 6 8 10 12 16 20 24'),
        ...names('radius', 'xs sm md lg xl 2xl full'),
        ...names('control', 'xs sm md lg'),
        ...names('blur', 'sm md lg'),
        ...names('duration', 'instant fast base slow slower'),
        ...names('ease', 'standard out in in-out back'),
        ...names('z', 'dropdown sticky overlay modal popover toast tooltip'),
        ...names('ring', 'width offset'),
        '--nw-cut',
        '--nw-grid-size',
      ].sort(),
    )
  })

  it('carry the values the plan fixes', () => {
    expect(names('radius', 'xs sm md lg xl 2xl full').map((name) => root[name])).toEqual(
      '2px 4px 8px 12px 16px 24px 9999px'.split(' '),
    )
    expect(names('control', 'xs sm md lg').map((name) => root[name])).toEqual(
      '1.75rem 2rem 2.5rem 3rem'.split(' '),
    )
    expect(names('ring', 'width offset').map((name) => root[name])).toEqual(['2px', '2px'])
    expect(root['--nw-cut']).toBe('10px')
    expect(root['--nw-grid-size']).toBe('32px')
    expect(root['--nw-font-display']).toMatch(/^"?Space Grotesk Variable"?,/)
    expect(root['--nw-font-sans']).toMatch(/^"?Inter Variable"?,/)
    expect(root['--nw-font-mono']).toMatch(/^"?Martian Mono Variable"?,/)
  })
})

describe('glow, gradient and cut tokens', () => {
  it.each(flavorNames)('are re-declared on the %s scope from its own colors', (flavor) => {
    const vars = cascade(tokens, { flavor })
    expect(vars['--nw-flavor-dark']).toBe(flavorMeta[flavor].dark ? '1' : '0')
    expect(vars['--nw-glow-color']).toBe('var(--nw-primary)')
    expect(vars['--nw-glow-strength']).toContain('var(--nw-flavor-dark)')
    expect(vars['--nw-gradient-wire']).toBe(
      'linear-gradient(135deg, var(--nw-primary), var(--nw-secondary))',
    )
    for (const name of [
      'gradient-haze',
      'glow-wire',
      'glow-drop-wire',
      ...['sm', 'md', 'lg'].map((size) => `shadow-${size}`),
      'scanlines',
      'grid-line',
      'selection',
      'backdrop',
      'glass',
    ])
      expect(vars[`--nw-${name}`], name).toBeTruthy()
  })

  it('are rebuilt on every element from the glow color, the cut size and the fill', () => {
    const each = find(tokens, '*, ::before, ::after')?.declarations ?? {}
    expect(Object.keys(each).sort()).toEqual(
      [
        ...names('glow', 'sm md lg text drop-sm drop-md drop-lg'),
        ...names('cut', 'path ring surface'),
      ].sort(),
    )
    for (const name of names('glow', 'sm md lg text drop-sm drop-md drop-lg')) {
      expect(each[name], name).toContain('var(--nw-glow-color)')
      expect(each[name], name).toContain('var(--nw-glow-strength)')
    }
    for (const name of names('glow', 'drop-sm drop-md drop-lg'))
      expect(each[name], name).toMatch(/^drop-shadow\(/)
    expect(each['--nw-cut-path']).toMatch(/^polygon\(0 0, calc\(100% - var\(--nw-cut\)\) 0,/)
    expect(each['--nw-cut-ring']).toMatch(
      /^polygon\(evenodd, 0 0, calc\(100% - var\(--nw-cut\)\) 0,/,
    )
    expect(each['--nw-cut-surface']).toMatch(
      /^linear-gradient\(225deg, transparent calc\(var\(--nw-cut\) \* \.7071\)/,
    )
    expect(each['--nw-cut-surface']).toContain('var(--nw-fill, var(--nw-panel))')
  })

  it('registers the motif inputs as non-inheriting', () => {
    for (const name of ['--nw-fill', '--nw-edge'])
      expect(find(tokens, `@property ${name}`)?.declarations, name).toEqual({
        syntax: '"*"',
        inherits: 'false',
      })
  })
})
