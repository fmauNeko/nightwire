import { mkdirSync, writeFileSync } from 'node:fs'
import { formatRgb, parse } from 'culori'
import {
  accentNames,
  colorNames,
  defaultFlavor,
  flavorMeta,
  flavorNames,
  palette,
} from '../src/palette.ts'
import type { FlavorName } from '../src/palette.ts'
import { semanticRoles } from '../src/roles.ts'
import { onAccentFor } from './gate.ts'

const out = new URL('../dist/', import.meta.url)
mkdirSync(new URL('css/', out), { recursive: true })
writeFileSync(new URL('palette.json', out), JSON.stringify(palette, null, 2) + '\n')

const channels = (hex: string) => {
  const rgb = parse(hex)
  if (rgb?.mode !== 'rgb') throw new Error(`not a hex color: ${hex}`)
  return [rgb.r, rgb.g, rgb.b].map((v) => Math.round(v * 255)).join(' ')
}

const block = (selector: string, flavor: FlavorName) =>
  [
    `  ${selector} {`,
    `    color-scheme: ${flavorMeta[flavor].dark ? 'dark' : 'light'};`,
    ...colorNames.flatMap((name) => [
      `    --nw-${name}: ${palette[flavor][name]};`,
      `    --nw-${name}-rgb: ${channels(palette[flavor][name])};`,
    ]),
    `    --nw-flavor-dark: ${flavorMeta[flavor].dark ? 1 : 0};`,
    `    --nw-on-accent: var(--nw-${onAccentFor(flavor)});`,
    `    --nw-accent: var(--nw-${semanticRoles.primary});`,
    '  }',
  ].join('\n')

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

// `:root` and `[data-flavor]` tie on specificity, so the default block comes first and an
// explicit data-flavor on <html> wins by source order.
writeFileSync(
  new URL('css/palette.css', out),
  sheet([
    block(`:root, [data-flavor="${defaultFlavor}"]`, defaultFlavor),
    ...flavorNames
      .filter((flavor) => flavor !== defaultFlavor)
      .map((flavor) => block(`[data-flavor="${flavor}"]`, flavor)),
  ]),
)
for (const flavor of flavorNames)
  writeFileSync(new URL(`css/${flavor}.css`, out), sheet([block(':root', flavor)]))
console.log(
  `built palette.json and css for ${flavorNames.length} flavors (${formatRgb(palette.nocturne.indigo)})`,
)
