# @nyxwire/palette

Nyxwire's four flavors, each with 12 neutrals and 12 accents. The hex values
are canonical. The build derives RGB (channels from 0 to 255), HSL (hue in
degrees, saturation and lightness from 0 to 1), and OKLCH (lightness from 0 to 1,
chroma, and hue in degrees). The shipped JavaScript uses precomputed data, so
importing it performs no color conversion.

## JavaScript and JSON

```sh
pnpm add @nyxwire/palette
```

```ts
import { flavors, flavorEntries, semanticRoles, syntaxRoles } from '@nyxwire/palette'
import type { FlavorName, ColorName, Flavor, ColorFormat } from '@nyxwire/palette'

const primary = flavors.nocturne.colors[semanticRoles.primary].hex
const comment = syntaxRoles.comment // { color: 'overlay2', fontStyle: 'italic' }
```

Use `flavors` for lookup by ID and `flavorEntries` to iterate in display order:
Abyss, Nocturne, Twilight, Lumen. Each `Flavor` has `id`, `name`, `order`, `dark`,
`onAccent`, and `colors` keyed by token name. Each `ColorFormat` has `name`,
`label`, `order`, `accent`, `hex`, `rgb`, `hsl`, and `oklch`.

The original hex-only `palette`, `defaultFlavor`, `flavorMeta`, and the ordered
`flavorNames`, `colorNames`, `neutralNames`, and `accentNames` are also exported.
Other exported types include `DarkFlavorName`, `NeutralName`, `AccentName`,
`SemanticRole`, and `SyntaxRoleName`.

```js
import data from '@nyxwire/palette/palette.json' with { type: 'json' }

console.log(data.flavors.lumen.colors.base.hex)
console.log(data.palette.lumen.base) // hex-only data
```

JSON carries the same data as the JavaScript entry point, including both role maps.
`semanticRoles` maps 23 interface roles to color names. `syntaxRoles` maps syntax
and editor roles to `{ color, fontStyle?, opacity? }`: comments are italic, the
selection color is indigo at 30%, code backgrounds use crust, and line highlights
use surface0. Use the color named by `flavor.onAccent` for text on solid accents.
Semantic CSS variables, soft-intent mixes, backdrops, and glass belong to
`@nyxwire/css`.

## CSS and scopes

```css
@import '@nyxwire/palette/css';
/* To pin a single flavor instead: @import '@nyxwire/palette/css/abyss.css'; */

body {
  background: var(--nw-base);
  color: var(--nw-text);
}

.highlight {
  background: rgb(var(--nw-indigo-rgb) / 0.5);
}
```

The combined sheet defaults to Nocturne and uses Lumen on a root with no
`data-flavor` when the system prefers light. Set `data-flavor` to `abyss`,
`nocturne`, `twilight`, or `lumen` on the root or any nested element for an explicit
choice. A single-flavor sheet pins that flavor on `:root` regardless of system
preference.

All rules are in `@layer theme`. Each flavor declares `color-scheme`, `--nw-on-accent`,
and `--nw-flavor-dark` (`1` in dark flavors, `0` in Lumen). Every `--nw-<color>` hex
token has a matching `--nw-<color>-rgb` with space-separated channels. Numeric
suffixes are part of the name: `--nw-surface0`, not `--nw-surface-0`.
Set `data-accent="ice"` (or any accent ID) to switch `--nw-accent` from indigo to
that token. A flavor nested in an accent scope resolves the accent against its own
colors.

## Flavors and color roles

| Flavor             | Base      | Text      | Indigo    | Synth     | On accent |
| ------------------ | --------- | --------- | --------- | --------- | --------- |
| Abyss (HUD)        | `#080720` | `#f0f1f7` | `#848fff` | `#ff47d8` | `#030312` |
| Nocturne (default) | `#14093e` | `#f2f3fa` | `#848fff` | `#ff47d8` | `#0a0329` |
| Twilight           | `#271a4b` | `#f5f4fa` | `#848fff` | `#ff47d8` | `#1b1136` |
| Lumen (light)      | `#eae6ff` | `#1f0e47` | `#4940d7` | `#a8008b` | `#eae6ff` |

Neutrals cover the canvas (`base`), secondary and sunken backgrounds (`mantle`,
`crust`), raised fills (`surface0`–`surface2`), lines (`overlay0`–`overlay1`),
icons and comments (`overlay2`), secondary text (`subtext0`, `subtext1`), and
primary text (`text`). Dark ramps get lighter from crust to text. In Lumen,
crust, mantle, and base get lighter; the raised fills, overlays, subtexts,
and text get progressively darker from surface0 to text.

Accents are indigo (primary), iris (links and parameters), flux (keywords),
synth (secondary and decorators), alarm (danger and deletions), flare (numbers
and constants), volt (warning and types), matrix (success and strings), circuit
(operators and regex), ice (tertiary and properties), arc (info and functions),
and steel (muted silver). The three dark flavors share exactly the same accent
hex values.

## Contrast gate and preview

From the workspace root:

```sh
pnpm --filter @nyxwire/palette build
pnpm --filter @nyxwire/palette test
pnpm --filter @nyxwire/palette typecheck
pnpm check:contrast
pnpm --filter @nyxwire/palette preview
```

The preview writes `packages/palette/preview/index.html`, with switchable flavor
swatches, contrast ratios, semantic and syntax examples, and the gate report.

The pure evaluator in `scripts/gate.ts` and the check CLI require:

| Color       | Backgrounds                              | Minimum |
| ----------- | ---------------------------------------- | ------- |
| Text        | crust, mantle, base, surface0            | 7:1     |
| Text        | surface1, surface2                       | 4.5:1   |
| Subtext1    | crust, mantle, base, surface0            | 4.5:1   |
| Subtext0    | crust, mantle, base                      | 4.5:1   |
| Overlay2    | base                                     | 3:1     |
| Overlay1    | base, mantle                             | 3:1     |
| Overlay0    | base (decorative only)                   | 1.4:1   |
| Each accent | crust, mantle, base, surface0            | 4.5:1   |
| On-accent   | Every accent in the corresponding flavor | 4.5:1   |

Accent pairs must be at least `0.06` apart in OKLab distance. Flavor bases must
be at least `0.03` away from each identity reference; distances between `0.03`
and `0.045` are advisories. APCA Lc is informational. The CLI reports every color
against base and exits `1` on a hard failure. From `packages/palette`,
`node scripts/check.ts --stdin` accepts a candidate hex-only palette on standard
input: four flavor keys, each with all 24 named hex colors. To check the shipped
JSON through stdin, pass its `palette` property, not the entire data object.

These are solid-color contrast guarantees, not a WCAG certification of an
interface. Check composited colors, imagery, focus, keyboard behavior, and
target sizes where the palette is used.

## For AI agents

This package ships Markdown docs for its exact version in `dist/docs/`, so coding agents can read the API instead of guessing it. Run `npx @nyxwire/cli agents-md` in your project to index them in `AGENTS.md`; [AI tools](https://nyxwire.dissidence.ovh/getting-started/ai/) also covers the agent skill, the MCP server and llms.txt.
