import { beforeAll, describe, expect, test } from 'vitest'
import { compileFixture, cssFile, cssSourceFile, packageFile } from './helpers.js'

const theme = packageFile('theme.css')
const tokens = cssFile('tokens.css')

function declarations(css: string) {
  return new Set(css.match(/--nw-[\w-]+(?=\s*:)/g) ?? [])
}

const semanticColors = [...declarations(cssSourceFile('semantic.css'))]
  .filter((token) => token !== '--nw-soft-ink')
  .map((token) => token.slice(5))
const paletteColors = [
  ...new Set([...tokens.matchAll(/--nw-([a-z0-9]+)-rgb:/g)].map(([, color]) => color)),
]
const glowColors = [
  ...semanticColors.map((color) => [color, color] as const),
  ...paletteColors.flatMap(
    (color) =>
      [
        [`nw-${color}`, color],
        [color, color],
      ] as const,
  ),
]
const sharedKeyframes = [...cssSourceFile('motion.css').matchAll(/@keyframes (nw-[\w-]+)/g)].map(
  ([, name]) => name!,
)

describe('token coverage', () => {
  test('every semantic color has a same-named theme color', () => {
    expect(semanticColors).toHaveLength(41)
    for (const color of semanticColors) {
      expect(theme, color).toContain(`--color-${color}: var(--nw-${color});`)
    }
  })

  test('all 24 palette colors use collision-safe nw-prefixed keys', () => {
    expect(paletteColors).toHaveLength(24)
    for (const color of paletteColors) {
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

  test('theme animations map exactly to the shared keyframes', () => {
    const mapped = [...theme.matchAll(/--animate-[\w-]+: (nw-[\w-]+)/g)].map(([, name]) => name)
    expect(mapped.sort()).toEqual([...sharedKeyframes].sort())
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
      ...sharedKeyframes.map((name) => `animate-${name.slice(3)}`),
      'hover:animate-glow-pulse',
      'lumen:bg-canvas',
      'light:bg-canvas',
      'dark:bg-canvas',
      'abyss:text-fg',
      'nocturne:text-fg',
      'twilight:text-fg',
      'cut',
      'wire',
      'wire-glow',
      'bg-wire',
      'text-wire',
      'glass',
      'glow-sm',
      'glow-md',
      'glow-lg',
      ...glowColors.flatMap(([key]) => [`glow-${key}`, `text-glow-${key}`]),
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
  ])('%s resolves its runtime token', (_candidate, declaration) => {
    expect(css).toContain(declaration)
  })

  test.each(glowColors)('both %s glow aliases resolve --nw-%s', (key, color) => {
    for (const prefix of ['glow', 'text-glow']) {
      expect(css).toContain(`.${prefix}-${key} {\n    --nw-glow-color: var(--nw-${color});`)
    }
  })

  test('wire background, wire text and glass emit their own token-backed properties', () => {
    expect(css).toContain('.bg-wire {\n    background-image: var(--nw-gradient-wire);')
    expect(css).toMatch(
      /\.text-wire\s*\{[^}]*background-image: var\(--nw-gradient-wire\);[^}]*background-clip: text;[^}]*color: transparent;/,
    )
    expect(css).toMatch(
      /\.glass\s*\{[^}]*background-color: var\(--nw-glass\);[^}]*backdrop-filter: blur\(var\(--nw-blur-md\)\);/,
    )
    expect(css).toMatch(
      /\.text-wire\s*\{[^}]*@media \(forced-colors: active\)\s*\{[^}]*color: CanvasText;/i,
    )
  })

  test.each(sharedKeyframes)('%s compiles a utility using the imported keyframe', (name) => {
    expect(css).toContain(`.animate-${name.slice(3)} {\n    animation: ${name} `)
    expect(css).toMatch(new RegExp(`@keyframes ${name}\\s*\\{`))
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
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\)[\s\S]*?animation-duration: \.?(?:0\.)?01ms !important;[\s\S]*?animation-iteration-count: 1 !important;/,
    )
    expect(css).toContain('@media (forced-colors: active)')
    expect(css).toContain('animation: nw-fade-in var(--nw-duration-base)')
    expect(css).toMatch(/\.hover\\:animate-glow-pulse:hover\s*\{\s*animation: nw-glow-pulse /)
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
