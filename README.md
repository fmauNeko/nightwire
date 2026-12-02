# Nightwire

An indigo neon design system for web apps: one palette, four flavors, and matching implementations for plain CSS, Tailwind CSS v4, Vue 3, Astro and Starlight. Its signature details are chamfered corners, gradient wire edges, indigo glow, scanlines and a circuit grid, set in Space Grotesk, Inter and Martian Mono.

## Flavors

| Flavor             | Mood                         | Base      | Text      | Primary (indigo) |
| ------------------ | ---------------------------- | --------- | --------- | ---------------- |
| Abyss              | Near-black indigo, for HUDs  | `#080720` | `#f0f1f7` | `#848fff`        |
| Nocturne (default) | Deep electric indigo         | `#14093e` | `#f2f3fa` | `#848fff`        |
| Twilight           | Dusky violet-indigo, softest | `#271a4b` | `#f5f4fa` | `#848fff`        |
| Lumen              | Lavender daylight, light     | `#eae6ff` | `#1f0e47` | `#4940d7`        |

Every flavor has 24 colors: 12 neutrals (`crust` to `text`) and 12 accents (indigo, iris, flux, synth, alarm, flare, volt, matrix, circuit, ice, arc, steel).

## Packages

| Package                                      | What it gives you                                                                                |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| [`@nightwire/palette`](packages/palette)     | The colors as TS, JSON and CSS variables, semantic and syntax roles, and the contrast gate       |
| [`@nightwire/css`](packages/css)             | Tokens, bundled fonts, base, typography, motif utilities and 37 framework-free `nw-*` components |
| [`@nightwire/tailwind`](packages/tailwind)   | A CSS-first Tailwind v4 theme: semantic colors, flavor variants, motif utilities and `cn()`      |
| [`@nightwire/vue`](packages/vue)             | 51 `Nw*` Vue 3 components on Reka UI, styled with the Tailwind theme                             |
| [`@nightwire/astro`](packages/astro)         | An Astro integration with a flash-free flavor runtime, a layout and a flavor select              |
| [`@nightwire/starlight`](packages/starlight) | A Starlight plugin that themes every surface, adds a flavor picker and palette-based code themes |

[`apps/docs`](apps/docs) is the documentation site, built with Starlight and the plugin above.

## Development

Requirements: Node.js 22.18 or newer and pnpm 10.

```sh
pnpm install
pnpm check:contrast # contrast, accent distance and identity gate
pnpm preview        # regenerate packages/palette/preview/index.html
pnpm build          # every package (palette -> css -> tailwind -> vue, astro, starlight)
pnpm test           # Vitest everywhere; Vue tests run in headless Chromium
pnpm typecheck
pnpm --filter docs dev   # the documentation site
pnpm --filter @nightwire/vue dev   # the Vue showcase
```

Vue browser tests need Playwright's Chromium once: `pnpm --filter @nightwire/vue exec playwright install chromium`.

Open `packages/palette/preview/index.html` in a browser to review every flavor.
