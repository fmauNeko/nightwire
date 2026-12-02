import { beforeAll, describe, expect, test } from 'vitest'
import { compileFixture, cssFile, cssSourceFile, packageFile } from './helpers.js'

const theme = packageFile('theme.css')
const tokens = cssFile('tokens.css')

function declarations(css: string) {
  return new Set(css.match(/--nw-[\w-]+(?=\s*:)/g) ?? [])
}

describe('token coverage', () => {
  test('every semantic color has a same-named theme color', () => {
    const semantic = declarations(cssSourceFile('semantic.css'))
    semantic.delete('--nw-soft-ink')
    expect(semantic.size).toBe(41)
    for (const token of semantic) {
      expect(theme, token).toContain(`--color-${token.slice(5)}: var(${token});`)
    }
  })

  test('all 24 palette colors use collision-safe nw-prefixed keys', () => {
    const colors = [
      ...new Set([...tokens.matchAll(/--nw-([a-z0-9]+)-rgb:/g)].map((match) => match[1])),
    ]
    expect(colors).toHaveLength(24)
    for (const color of colors) {
      expect(theme).toContain(`--color-nw-${color}: var(--nw-${color});`)
    }
  })

  test('every referenced Nightwire token exists in the built foundation', () => {
    const available = declarations(tokens)
    for (const [, property] of tokens.matchAll(/@property\s+(--nw-[\w-]+)/g)) {
      if (property) available.add(property)
    }
    for (const token of theme.match(/var\((--nw-[\w-]+)/g) ?? []) {
      expect(available.has(token.slice(4)), token).toBe(true)
    }
  })

  test('every theme animation has a keyframe in the imported base', () => {
    const base = cssFile('base.css')
    for (const [, name] of theme.matchAll(/--animate-[\w-]+: (nw-[\w-]+)/g)) {
      expect(base).toContain(`@keyframes ${name}`)
    }
  })
})

describe('compiled utilities', () => {
  let css: string

  beforeAll(async () => {
    css = await compileFixture([
      'bg-primary',
      'bg-primary/20',
      'bg-nw-surface0',
      'text-fg-muted',
      'text-base',
      'text-2xs',
      'text-xs',
      'text-xl',
      'font-display',
      'p-4',
      'rounded-md',
      'rounded-full',
      'shadow-md',
      'shadow-glow-md',
      'text-shadow-glow',
      'blur-md',
      'ease-back',
      'transition-colors',
      'animate-fade-in',
      'animate-spin',
      'lumen:bg-canvas',
      'light:bg-canvas',
      'dark:bg-canvas',
      'abyss:text-fg',
      'nocturne:text-fg',
      'twilight:text-fg',
      'cut',
      'wire',
      'wire-glow',
      'glow-sm',
      'glow-md',
      'glow-lg',
      'glow-nw-flux',
      'text-glow',
      'scanlines',
      'grid-bg',
      'glitch',
      'absolute',
      'inline-flex',
    ])
  })

  test.each([
    ['bg-primary', 'background-color: var(--nw-primary)'],
    ['bg-nw-surface0', 'background-color: var(--nw-surface0)'],
    ['text-fg-muted', 'color: var(--nw-fg-muted)'],
    ['text-base', 'font-size: var(--nw-text-base)'],
    ['text-2xs', 'font-size: var(--nw-text-2xs)'],
    ['font-display', 'font-family: var(--nw-font-display)'],
    ['p-4', 'padding: calc(var(--nw-space-1) * 4)'],
    ['rounded-md', 'border-radius: var(--nw-radius-md)'],
    ['rounded-full', 'border-radius: var(--nw-radius-full)'],
    ['shadow-md', '--tw-shadow: var(--nw-shadow-md)'],
    ['shadow-glow-md', '--tw-shadow: var(--nw-glow-md)'],
    ['text-shadow-glow', 'text-shadow: var(--nw-glow-text)'],
    ['blur-md', 'blur(var(--nw-blur-md))'],
    ['ease-back', 'transition-timing-function: var(--nw-ease-back)'],
    ['glow-nw-flux', '--nw-glow-color: var(--nw-flux)'],
  ])('%s resolves its runtime token', (_candidate, declaration) => {
    expect(css).toContain(declaration)
  })

  test('opacity modifiers retain var() references', () => {
    expect(css).toContain('color-mix(in oklab, var(--nw-primary) 20%, transparent)')
  })

  test('text-base remains a font size and small sizes inherit leading', () => {
    expect(css).toMatch(/\.text-base\s*\{\s*font-size: var\(--nw-text-base\);\s*\}/)
    expect(css).toMatch(/\.text-xs\s*\{\s*font-size: var\(--nw-text-xs\);\s*\}/)
    expect(css).toContain('line-height: var(--tw-leading, var(--nw-leading-snug))')
  })

  test.each(['abyss', 'nocturne', 'twilight', 'lumen'])(
    '%s uses its data-flavor scope',
    (flavor) => {
      expect(css).toContain(`.${flavor}\\:`)
      expect(css).toContain(`[data-flavor='${flavor}']`)
    },
  )

  test('dark matches every dark flavor and light is lumen', () => {
    const dark = css.match(/\.dark\\:bg-canvas:where\(([^)]*)\)/)?.[1] ?? ''
    for (const flavor of ['abyss', 'nocturne', 'twilight']) {
      expect(dark).toContain(`[data-flavor='${flavor}']`)
    }
    expect(dark).not.toContain('lumen')
    expect(css).toContain(
      ".light\\:bg-canvas:where([data-flavor='lumen'], [data-flavor='lumen'] *)",
    )
  })

  test.each([
    ['background: var(--nw-cut-surface)'],
    ['clip-path: var(--nw-cut-ring)'],
    ['var(--nw-gradient-wire) border-box'],
    ['box-shadow: var(--nw-glow-wire)'],
    ['box-shadow: var(--nw-glow-sm)'],
    ['box-shadow: var(--nw-glow-md)'],
    ['box-shadow: var(--nw-glow-lg)'],
    ['filter: var(--nw-glow-drop-md)'],
    ['background-image: var(--nw-scanlines)'],
    ['background-size: calc(var(--nw-grid-size) * 4)'],
    ['animation: nw-glitch 480ms steps(1, end) 1'],
  ])('motif emits %s', (declaration) => {
    expect(css).toContain(declaration)
  })

  test('position and display classes can override motif defaults', () => {
    expect(css.indexOf('.cut {')).toBeLessThan(css.indexOf('.absolute {'))
    expect(css.indexOf('.glitch:where(')).toBeLessThan(css.indexOf('.inline-flex {'))
  })

  test('motion, forced-colors and keyframe fallbacks survive compilation', () => {
    expect(css).toContain('@media (prefers-reduced-motion: no-preference)')
    expect(css).toContain('@media (prefers-reduced-motion: reduce)')
    expect(css).toContain('@media (forced-colors: active)')
    expect(css).toContain('@keyframes nw-fade-in')
    expect(css).toContain('@keyframes nw-spin')
    expect(css).toContain('animation: nw-fade-in var(--nw-duration-base)')
    expect(css).toContain('animation: nw-spin 1s linear infinite')
  })

  test('preflight resolves Nightwire font families', () => {
    expect(css).toContain('--default-font-family: var(--nw-font-sans)')
    expect(css).toContain('--default-mono-font-family: var(--nw-font-mono)')
  })
})

test('unprefixed raw palette utilities do not exist', async () => {
  const css = await compileFixture(['bg-base', 'text-indigo'])
  expect(css).not.toContain('.bg-base')
  expect(css).not.toContain('.text-indigo')
})
