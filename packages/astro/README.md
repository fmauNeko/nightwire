# @nyxwire/astro

Astro 7 integration and framework-free components for Nyxwire websites. Fonts, colors and
styles are bundled locally; nothing loads from a CDN.

## Install

```sh
pnpm add @nyxwire/astro @nyxwire/css
```

## Integration

```js
// astro.config.mjs
import { defineConfig } from 'astro/config'
import nyxwire from '@nyxwire/astro'

export default defineConfig({
  integrations: [nyxwire({ flavors: { dark: 'nocturne' }, accent: 'indigo' })],
})
```

The integration inserts a synchronous, self-contained script into the `<head>` of every page
(`injectScript('head-inline')`), so the flavor is applied before first paint and before any island
hydrates. It imports the chosen stylesheet through Astro's `page-ssr` stage. Invalid values and
unknown option names throw `NyxwireOptionsError`, naming the option, the accepted values and
what was received.

| Option          | Values                                                                                                  | Default    |
| --------------- | ------------------------------------------------------------------------------------------------------- | ---------- |
| `flavors.dark`  | `abyss`, `nocturne`, `twilight`                                                                         | `nocturne` |
| `flavors.light` | `lumen`                                                                                                 | `lumen`    |
| `defaultFlavor` | `auto`, `abyss`, `nocturne`, `twilight`, `lumen`                                                        | `auto`     |
| `accent`        | `indigo`, `iris`, `flux`, `synth`, `alarm`, `flare`, `volt`, `matrix`, `circuit`, `ice`, `arc`, `steel` | none       |
| `persist`       | `true`, `false`                                                                                         | `true`     |
| `styles`        | `'full'`, `'tokens'`, `false`                                                                           | `'full'`   |
| `css`           | `true`, `false`                                                                                         | `true`     |

- `flavors.dark` is the flavor Auto resolves to when the system prefers dark; `flavors.light` is
  used when it prefers light.
- `defaultFlavor` is the preference used when nothing valid is stored. `auto` follows
  `prefers-color-scheme`.
- `accent` sets `data-accent` on `<html>` and re-points `--nw-primary` (links, active states,
  focus rings). Without it, the palette default (indigo) applies.
- `persist: false` keeps choices in memory only and ignores stored values.
- `styles: 'full'` imports `@nyxwire/css`. `'tokens'` imports `@nyxwire/css/tokens.css` and
  `@nyxwire/css/fonts.css` only, leaving element and component styling to your app. `false`
  imports no CSS. `css: false` is shorthand for `styles: false`.

## Layout

```astro
---
import Layout from '@nyxwire/astro/components/Layout.astro'
import FlavorSelect from '@nyxwire/astro/components/FlavorSelect.astro'
---

<Layout title="Settings" description="Choose your appearance." lang="en" class="settings">
  <link slot="head" rel="icon" href="/favicon.svg" />
  <main class="nw-container nw-stack">
    <h1>Settings</h1>
    <FlavorSelect label="Color flavor" />
  </main>
</Layout>
```

Layout renders a complete document for non-Starlight routes. It accepts `title` (default
`Nyxwire`), `description`, `lang` (default `en`), `flavor`, `accent` and `class` (on `<body>`).
The default slot holds the page, and the `head` slot holds extra metadata. It applies the
token-based page background, foreground, font and line height. It does not impose a content grid
or wrap your content in landmarks.

Without a `flavor` prop, the server HTML leaves the flavor unset, so the palette's
system-preference CSS works without JavaScript. Theme-color metadata then uses dark and light media
queries (the default dark flavor's base and Lumen's base). A `flavor` prop supplies the initial
server attributes (`data-flavor`, `data-theme`) and that flavor's base color. After load, the
runtime owns the root attributes and updates theme-color metadata to the resolved flavor. For an
intentional initial preference, also set `defaultFlavor` on the integration; a saved visitor choice
always takes priority. Layout's `accent` prop is likewise only the initial attribute: configure
the integration's `accent` to keep it at runtime.

**Script ownership:** Layout never renders FlavorScript. With the integration, do not add
FlavorScript. Without the integration, put FlavorScript in Layout's `head` slot yourself, because
Layout alone emits no flavor runtime. Stylesheets are likewise owned by the integration or by your
own imports.

Layout does not preload fonts. Importing the full CSS or `fonts.css` loads the three locally
bundled variable families: Space Grotesk (display), Inter (body) and Martian Mono (code).

## FlavorScript without the integration

```astro
---
import '@nyxwire/css'
import Layout from '@nyxwire/astro/components/Layout.astro'
import FlavorScript from '@nyxwire/astro/components/FlavorScript.astro'
---

<Layout title="Standalone page">
  <FlavorScript slot="head" flavors={{ dark: 'twilight' }} accent="ice" />
  <main><h1>Standalone page</h1></main>
</Layout>
```

FlavorScript accepts the same options as the integration and emits an `is:inline` script. Its
`styles` and `css` props are validated but import nothing: standalone pages import CSS themselves.
Include it once, in the head, before paint.

## FlavorSelect

FlavorSelect renders `<nw-flavor-select>`: a segmented control of native buttons (Auto, Abyss,
Nocturne, Twilight, Lumen) inside a labelled `role="group"`. Each button uses `aria-pressed`, the
group uses a roving tabindex, and Arrow keys, Home and End move and select. Button titles carry each
flavor's mood from the palette. `label` (default `Color flavor`) is the group's accessible name,
and `class` applies to the custom element.

The active option is highlighted from the `data-nw-flavor-preference` attribute on `<html>`, so it
is correct before the element hydrates. Every selector on the page stays in sync through the
`nyxwire:flavor` event. Listeners are removed when an element disconnects. Buttons stay disabled
until a runtime is available, including when JavaScript is disabled. Focus rings, hover states,
`prefers-reduced-motion` and forced-colors mode are handled with Nyxwire tokens.

## Shared runtime API

The package root exports:

- Default `nyxwire(options?): AstroIntegration`.
- `buildFlavorScript(options?): string`: a validated, self-contained inline IIFE, also used by the
  `@nyxwire/starlight` ThemeProvider.
- `resolveFlavor(stored, prefersLight, options?): FlavorName`: pure resolution; invalid or missing
  storage falls back to `defaultFlavor`.
- `flavorRuntime(config: FlavorRuntimeConfig)`: the self-contained browser entry.
- `normalizeOptions`, `NyxwireOptionsError`, `isFlavorName`, `isFlavorPreference` and
  `isAccentName`.
- `FLAVOR_STORAGE_KEY` (`nyxwire-flavor`), `ACCENT_STORAGE_KEY` (`nyxwire-accent`),
  `FLAVOR_CHANGE_EVENT` (`nyxwire:flavor`, also exported as `FLAVOR_EVENT`), `flavorIds` /
  `FLAVOR_IDS` and `darkFlavorIds`, all derived from the palette.
- Types `NyxwireOptions`, `NyxwireConfig` (alias `FlavorConfig`), `FlavorRuntimeConfig`,
  `FlavorPreference`, `StyleMode`, `FlavorController`, `NyxwireRuntime`, `FlavorChangeDetail`,
  `FlavorName`, `DarkFlavorName` and `AccentName`.

The runtime stores the preference under `nyxwire-flavor` (`auto`, `abyss`, `nocturne`,
`twilight` or `lumen`) and the accent under `nyxwire-accent`; Vue's `useFlavor` uses the same key.
Auto resolves `prefers-color-scheme: light` to the light flavor and anything else to the configured
dark flavor. The runtime sets `data-flavor`, `data-theme` (`dark` or `light`),
`data-nw-flavor-preference`, `data-accent` and `color-scheme` on `<html>`. Blocked storage (privacy
mode, sandboxed frames) still allows an in-memory choice. Only Auto follows later system changes.

```js
window.nyxwire.getFlavor() // selected preference, including 'auto'
window.nyxwire.resolve() // resolved concrete flavor
window.nyxwire.setFlavor('twilight') // persists and applies
window.nyxwire.setFlavor('auto')
window.nyxwire.setAccent('volt') // persists and sets data-accent
window.nyxwire.setAccent(null) // removes data-accent (palette default)
window.nyxwire.getAccent()

document.addEventListener('nyxwire:flavor', ({ detail }) => {
  console.log(detail.flavor, detail.resolved, detail.theme, detail.accent)
})
```

The change event fires on initialization, on DOM readiness (so theme-color metadata parsed after
the script is updated), on explicit changes, and on system changes while Auto is selected.
Invalid programmatic flavors or accents throw before anything changes. Importing anything from
`@nyxwire/astro`, even `import type {} from '@nyxwire/astro'`, adds the `window.nyxwire` and
event typings.

## Tailwind

Configure Tailwind v4 through its Vite plugin, then use this global CSS:

```css
@import 'tailwindcss';
@import '@nyxwire/tailwind';
@import '@nyxwire/vue/tailwind.css';
```

Use `styles: 'tokens'` if Tailwind owns your base and component styling, or `styles: false` if
your global CSS already imports tokens and fonts. FlavorSelect styles itself from tokens alone, so
it needs no component stylesheet. Starlight sites have their own layer order: use
`@nyxwire/starlight` for their document shell.

## Vue islands

Configure `@astrojs/vue` alongside Nyxwire and import components from `@nyxwire/vue`. Render
static content through SSR, and add `client:visible` or `client:load` only to islands that need
interaction. Use `NwProvider` for the Vue component context. The head runtime applies flavor
attributes before islands hydrate, and both packages share the persisted flavor.

## Verification

```sh
pnpm build:astro
pnpm --filter @nyxwire/astro test
pnpm --filter @nyxwire/astro typecheck
pnpm build:docs
```

The docs app (`apps/docs`) is the end-to-end surface: it renders the flavor runtime in a real
Astro build.

## For AI agents

This package ships Markdown docs for its exact version in `dist/docs/`, so coding agents can read the API instead of guessing it. Run `npx @nyxwire/cli agents-md` in your project to index them in `AGENTS.md`; [AI tools](https://nyxwire.dissidence.ovh/getting-started/ai/) also covers the agent skill, the MCP server and llms.txt.
