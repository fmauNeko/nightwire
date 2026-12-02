# @nightwire/tailwind

CSS-first Nightwire theme for Tailwind CSS 4.3, plus a typed `cn()` merger using tailwind-merge 3.7. The package entry imports the Nightwire tokens, locally bundled fonts and base styles; it does not import the `@nightwire/css` component classes.

## Setup

Install `@nightwire/css`, `@nightwire/tailwind` and `tailwindcss`, then use the Tailwind Vite plugin or CLI. Put Tailwind first in the consumer stylesheet:

```css
@import 'tailwindcss';
@import '@nightwire/tailwind';
```

Set the flavor and accent on the document, or on any nested scope:

```html
<html lang="en" data-flavor="nocturne" data-accent="indigo">
  <body class="bg-canvas font-sans text-fg">
    <button class="h-11 rounded-md bg-primary px-5 font-semibold text-on-primary glow-sm">
      Connect
    </button>
  </body>
</html>
```

All mappings use `@theme inline`, so utilities reference `var(--nw-*)` directly. Flavor and accent changes, including nested scopes, need no recompilation. Opacity modifiers work too: `bg-primary/20` emits `color-mix(in oklab, var(--nw-primary) 20%, transparent)` with a fallback.

If the application already imports `@nightwire/css` (including its base and fonts), import only the mappings:

```css
@import 'tailwindcss';
@import '@nightwire/tailwind/theme.css';
```

The animation utilities use the `nw-*` keyframes in `@nightwire/css/base.css`; the theme-only form therefore expects that base to be present. In custom CSS, use `var(--nw-primary)` rather than `var(--color-primary)` when a value must follow nested flavor scopes.

### Font files with the Tailwind CLI

Vite and other bundlers rewrite the relative font URLs in `@nightwire/css/fonts.css`. The standalone CLI leaves `url("./fonts/...")` unchanged, so copy the font directory beside the emitted stylesheet. This package's `demo/copy-fonts.ts` resolves the files through the `@nightwire/css/fonts.css` export and copies them to `demo/fonts/`.

## Colors

Semantic keys work with every Tailwind color utility (`bg-*`, `text-*`, `border-*`, `ring-*`, `fill-*`, `stroke-*`, `outline-*`, `decoration-*`, `caret-*` and opacity modifiers).

| Role              | Complete keys                                                                      |
| ----------------- | ---------------------------------------------------------------------------------- |
| Surfaces          | `canvas`, `canvas-subtle`, `canvas-sunken`, `panel`, `panel-hover`, `panel-active` |
| Text              | `fg`, `fg-muted`, `fg-subtle`, `fg-faint`, `fg-disabled`                           |
| Lines             | `line`, `line-strong`, `line-bright`                                               |
| Intents           | `primary`, `secondary`, `tertiary`, `info`, `success`, `warning`, `danger`         |
| Intent companions | `on-<intent>` and `<intent>-soft` for every intent above                           |
| Interaction       | `ring`, `link`, `selection`, `shadow-ink`, `backdrop`, `glass`                     |

The 24 raw palette colors use the `nw-` prefix:

- Neutrals: `nw-crust`, `nw-mantle`, `nw-base`, `nw-surface0`, `nw-surface1`, `nw-surface2`, `nw-overlay0`, `nw-overlay1`, `nw-overlay2`, `nw-subtext0`, `nw-subtext1`, `nw-text`.
- Accents: `nw-indigo`, `nw-iris`, `nw-flux`, `nw-synth`, `nw-alarm`, `nw-flare`, `nw-volt`, `nw-matrix`, `nw-circuit`, `nw-ice`, `nw-arc`, `nw-steel`.

For example, `bg-nw-surface0` emits `background-color: var(--nw-surface0)`. The prefix is required: an unprefixed raw `--color-base` makes Tailwind interpret `text-base` as a color instead of the font-size utility.

## Other theme values

| Utilities                                                                            | Nightwire source                                        |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------- |
| `font-display`, `font-sans`, `font-mono`                                             | `--nw-font-display`, `--nw-font-sans`, `--nw-font-mono` |
| `text-2xs` through `text-7xl`                                                        | `--nw-text-2xs` through `--nw-text-7xl`                 |
| `leading-none`, `leading-tight`, `leading-snug`, `leading-normal`, `leading-relaxed` | corresponding `--nw-leading-*`                          |
| `tracking-tighter` through `tracking-widest`                                         | corresponding `--nw-tracking-*`                         |
| `rounded-xs` through `rounded-2xl`, `rounded-full`                                   | corresponding `--nw-radius-*`                           |
| `shadow-sm`, `shadow-md`, `shadow-lg`                                                | corresponding `--nw-shadow-*`                           |
| `shadow-glow-sm`, `shadow-glow-md`, `shadow-glow-lg`, `shadow-glow-wire`             | corresponding `--nw-glow-*`                             |
| `text-shadow-glow`                                                                   | `--nw-glow-text`                                        |
| `blur-sm`, `blur-md`, `blur-lg` and backdrop forms                                   | corresponding `--nw-blur-*`                             |
| `ease-standard`, `ease-out`, `ease-in`, `ease-in-out`, `ease-back`                   | corresponding `--nw-ease-*`                             |

The Tailwind spacing multiplier is `var(--nw-space-1)`, so `p-4`, `gap-1.5` and the rest of the spacing utilities follow the Nightwire 0.25rem grid. Default transition duration and easing use `--nw-duration-fast` and `--nw-ease-standard`. Text sizes from `xl` upward also bring the Nightwire snug/tight leading; smaller sizes inherit their context's leading.

Control heights, cut geometry, ring geometry, z-index and other tokens without a same-named Tailwind scale remain available with arbitrary values, for example `h-(--nw-control-md)`, `z-(--nw-z-modal)` and `[--nw-cut:1rem]`.

Tailwind's default colors and the parts of its scales that Nightwire does not override remain available. To remove default colors, put this reset after `@import 'tailwindcss'` and before the Nightwire import:

```css
@theme {
  --color-*: initial;
}
```

## Variants

| Variant                                      | Matching scope                                              |
| -------------------------------------------- | ----------------------------------------------------------- |
| `abyss:`, `nocturne:`, `twilight:`, `lumen:` | the corresponding `data-flavor` element and its descendants |
| `dark:`                                      | any of the three dark flavors                               |
| `light:`                                     | `data-flavor="lumen"`                                       |

These are attribute variants: set `data-flavor` explicitly. Like Tailwind's ancestor-based dark variant, an outer scope still matches inside a nested opposite scope; use the specific flavor utilities at that nested boundary when both could apply.

## Motif utilities

| Utility                         | Effect                                                                               |
| ------------------------------- | ------------------------------------------------------------------------------------ |
| `cut`                           | Chamfered top-right and bottom-left corners, with a 1px edge drawn by `::before`     |
| `wire`                          | 1px primary-to-secondary gradient edge                                               |
| `wire-glow`                     | Wire-colored bloom; becomes a drop-shadow on `cut`                                   |
| `glow-sm`, `glow-md`, `glow-lg` | Neon box shadow; becomes a drop-shadow on `cut`                                      |
| `glow-<color>`                  | Sets `--nw-glow-color` from any theme color, such as `glow-danger` or `glow-nw-flux` |
| `text-glow`                     | Text shadow from `--nw-glow-text`                                                    |
| `scanlines`                     | Pointer-transparent scanline overlay using `::after`                                 |
| `grid-bg`                       | Circuit grid and nodes from `--nw-grid-size` and `--nw-grid-line`                    |
| `glitch`                        | One glitch burst on hover/focus, disabled for reduced motion                         |

Paint cut and wire surfaces through their inputs rather than ordinary background and border utilities:

```html
<button class="cut wire glow-md p-5 text-on-primary [--nw-cut:12px] [--nw-fill:var(--nw-primary)]">
  Deploy
</button>
```

`--nw-fill` defaults to `--nw-panel`; `--nw-edge` defaults to `--nw-line`. A non-cut wire needs an opaque fill. `cut` reserves `::before` and `scanlines` reserves `::after`. Do not combine `grid-bg` with `cut` or `wire` on one element because all three paint `background`. The cut compounds target the literal `cut` class, so apply `cut` unconditionally when combining it with glow or wire. Reduced-motion and forced-colors fallbacks are included.

## Animations

`animate-spin`, `animate-pulse`, `animate-glow-pulse`, `animate-shimmer` and `animate-glitch` use the Nightwire keyframes. Entrances and exits are available as `animate-fade-in`, `animate-fade-out`, `animate-zoom-in`, `animate-zoom-out`, `animate-slide-in-from-{top,bottom,left,right}` and `animate-slide-out-to-{top,bottom,left,right}`. Their timing uses the Nightwire duration and easing tokens. The imported base collapses decorative motion under `prefers-reduced-motion: reduce`.

## Class merging

```ts
import { cn, twMergeConfig } from '@nightwire/tailwind/merge'

cn('glow-sm glow-primary', 'glow-lg') // 'glow-primary glow-lg'
cn('text-sm text-fg') // 'text-sm text-fg'
cn('bg-canvas', { 'bg-panel': true }, [false, 'p-4']) // 'bg-panel p-4'
cn('rounded-lg border bg-panel cut') // 'cut'
```

`cn()` accepts strings, numbers/bigints, booleans, null/undefined, nested readonly arrays and objects with truthy values. It uses no clsx dependency. Glow sizes share the box-shadow group, glow colors have their own group, and text glow belongs to text-shadow. Nightwire text sizes, colors and radii merge with Tailwind's standard groups; custom easings and animations extend their theme scales. Cut, wire and grid deduplicate and remove classes whose paint they replace.

Reuse the configuration with another merger:

```ts
import { extendTailwindMerge } from 'tailwind-merge'
import { twMergeConfig } from '@nightwire/tailwind/merge'

const merge = extendTailwindMerge(twMergeConfig)
```

For Tailwind Variants 4, use its configuration entry point:

```ts
import { createTV } from 'tailwind-variants/config'
import { twMergeConfig } from '@nightwire/tailwind/merge'

export const tv = createTV({ twMergeConfig })
```

## Demo

```sh
pnpm --filter @nightwire/tailwind demo
```

This runs `tailwindcss -i demo/input.css -o demo/output.css`, copies the local fonts and leaves a static relay dashboard in `demo/index.html`. Open that file directly; no server is required. The flavor radiogroup supports arrow keys, and flavor/accent choices persist in local storage under the same keys as the CSS demo.

## Verification

```sh
pnpm --filter @nightwire/tailwind build
pnpm --filter @nightwire/tailwind test
pnpm --filter @nightwire/tailwind typecheck
pnpm --filter @nightwire/tailwind demo
```

Build emits `dist/merge.js` and `dist/merge.d.ts`. Vitest checks token coverage against the CSS foundation, compiles the real package entry through `@tailwindcss/node`, and tests source and built class merging. The compiler is resolved from the installed CLI's dependency context rather than through pnpm hoisting.

This package supplies styling primitives; WCAG 2.2 AA for an application still depends on its chosen color pairs, markup and interactions. Compile tests verify generated CSS, not a rendered application's contrast, focus, target size, keyboard use or reflow.
