import { mkdirSync, writeFileSync } from 'node:fs'
import * as data from '../src/index.ts'
import type { FlavorName } from '../src/index.ts'

const { accentNames, colorNames, defaultFlavor, flavorNames, flavors, semanticRoles } = data

const out = new URL('../dist/', import.meta.url)
mkdirSync(new URL('css/', out), { recursive: true })
writeFileSync(new URL('palette.json', out), JSON.stringify(data, null, 2) + '\n')
writeFileSync(
  new URL('index.js', out),
  [
    "export * from './palette.js'",
    "export * from './roles.js'",
    "import { flavorNames } from './palette.js'",
    `export const flavors = ${JSON.stringify(flavors, null, 2)}`,
    'export const flavorEntries = flavorNames.map((id) => flavors[id])',
  ].join('\n') + '\n',
)

const block = (selector: string, id: FlavorName) => {
  const { colors, dark, onAccent } = flavors[id]
  return [
    `  ${selector} {`,
    `    color-scheme: ${dark ? 'dark' : 'light'};`,
    ...colorNames.flatMap((name) => {
      const { hex, rgb } = colors[name]
      return [`    --nw-${name}: ${hex};`, `    --nw-${name}-rgb: ${rgb.r} ${rgb.g} ${rgb.b};`]
    }),
    `    --nw-flavor-dark: ${dark ? 1 : 0};`,
    `    --nw-on-accent: var(--nw-${onAccent});`,
    `    --nw-accent: var(--nw-${semanticRoles.primary});`,
    '  }',
  ].join('\n')
}

// A var() is resolved on the element that declares it, so every flavor block resets --nw-accent
// to its own indigo. The two extra selectors outrank that reset (0,1,0) so a flavor scope nested
// in an accent scope keeps the accent, resolved against the nested palette: (0,3,0) for a flavor
// inside an accent, (0,4,0) when that accent is itself nested in another accent scope.
const accentScopes = accentNames
  .map((accent) => {
    const scope = `[data-accent="${accent}"]`
    const nested = `${scope} [data-flavor]:not([data-accent])`
    return [
      `  ${scope},`,
      `  ${nested},`,
      `  [data-accent] ${nested} {`,
      `    --nw-accent: var(--nw-${accent});`,
      '  }',
    ].join('\n')
  })
  .join('\n')

const sheet = (blocks: string[]) => `@layer theme {\n${[...blocks, accentScopes].join('\n')}\n}\n`

// The default comes first so explicit flavors win. :where() keeps the light fallback at the
// same specificity as a later [data-accent] on <html>, so it doesn't override a selected accent.
const lightFallback = [
  '  @media (prefers-color-scheme: light) {',
  block(':root:where(:not([data-flavor]))', 'lumen').replace(/^/gm, '  '),
  '  }',
].join('\n')
writeFileSync(
  new URL('css/palette.css', out),
  sheet([
    block(`:root, [data-flavor="${defaultFlavor}"]`, defaultFlavor),
    ...flavorNames
      .filter((flavor) => flavor !== defaultFlavor)
      .map((flavor) => block(`[data-flavor="${flavor}"]`, flavor)),
    lightFallback,
  ]),
)
for (const flavor of flavorNames)
  writeFileSync(new URL(`css/${flavor}.css`, out), sheet([block(':root', flavor)]))
console.log(`built palette data and css for ${flavorNames.length} flavors`)
