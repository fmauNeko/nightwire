import { mkdirSync, writeFileSync } from 'node:fs'
import { formatRgb, parse } from 'culori'
import { colorNames, flavorNames, palette } from '../src/palette.ts'
import { semanticRoles } from '../src/roles.ts'

const out = new URL('../dist/', import.meta.url)
mkdirSync(new URL('css/', out), { recursive: true })
writeFileSync(new URL('palette.json', out), JSON.stringify(palette, null, 2) + '\n')

const channels = (hex: string) => {
  const rgb = parse(hex)
  if (rgb?.mode !== 'rgb') throw new Error(`not a hex color: ${hex}`)
  return [rgb.r, rgb.g, rgb.b].map((v) => Math.round(v * 255)).join(' ')
}
const block = (selector: string, flavor: (typeof flavorNames)[number]) =>
  `${selector} {\n${colorNames
    .map((name) => `  --nw-${name}: ${palette[flavor][name]};\n  --nw-${name}-rgb: ${channels(palette[flavor][name])};`)
    .join('\n')}\n${Object.entries(semanticRoles)
    .map(([role, name]) => `  --nw-${role}: var(--nw-${name});`)
    .join('\n')}\n}\n`

const all = [
  block(':root, [data-flavor="nocturne"]', 'nocturne'),
  ...flavorNames.filter((f) => f !== 'nocturne').map((f) => block(`[data-flavor="${f}"]`, f)),
].join('\n')
writeFileSync(new URL('css/palette.css', out), all)
for (const flavor of flavorNames)
  writeFileSync(new URL(`css/${flavor}.css`, out), block(':root', flavor))
console.log(`built palette.json and css for ${flavorNames.length} flavors (${formatRgb(palette.nocturne.indigo)})`)
