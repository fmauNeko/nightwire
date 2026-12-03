# @nyxwire/starlight

Starlight 0.42 plugin that themes every Starlight surface with Nyxwire: page chrome, search,
sidebar, table of contents, content typography, asides, badges, cards, tabs, steps, file trees,
pagination, hero, banner and Expressive Code blocks. It adds a flavor selector (Auto, Abyss,
Nocturne, Twilight, Lumen) and per-flavor code themes generated from the palette. Fonts are bundled
locally; nothing loads from a CDN.

## Install

```sh
pnpm add @nyxwire/starlight
```

Peer dependencies: `astro` 7 and `@astrojs/starlight` 0.42 or later.

## Usage

```js
// astro.config.mjs
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import nyxwireStarlight from '@nyxwire/starlight'

export default defineConfig({
  integrations: [
    starlight({
      title: 'My docs',
      plugins: [nyxwireStarlight({ flavors: { dark: 'nocturne' }, accent: 'indigo' })],
      customCss: ['./src/styles/custom.css'],
    }),
  ],
})
```

During `config:setup` the plugin:

- prepends `@nyxwire/starlight/styles.css` to `customCss`, so your stylesheets load after it
  and win;
- overrides the `ThemeProvider` component and, with `flavorSelect`, the `ThemeSelect` component,
  keeping every other component override you configured;
- sets the Expressive Code themes, theme selector and `styleOverrides` (see below);
- registers a Vite virtual module (`virtual:nyxwire/starlight-runtime`) that hands the configured
  flavor runtime to the ThemeProvider.

If you already override `ThemeProvider` or `ThemeSelect`, your component is kept and the plugin
logs a warning. Nyxwire's ThemeSelect needs Nyxwire's ThemeProvider runtime.

## Options

Invalid values and unknown keys throw `NyxwireStarlightOptionsError` when the plugin is created.
Flavor and accent rules are shared with `@nyxwire/astro`.

| Option           | Values                                                                                                  | Default    |
| ---------------- | ------------------------------------------------------------------------------------------------------- | ---------- |
| `flavors.dark`   | `abyss`, `nocturne`, `twilight`                                                                         | `nocturne` |
| `flavors.light`  | `lumen`                                                                                                 | `lumen`    |
| `defaultFlavor`  | `auto`, `abyss`, `nocturne`, `twilight`, `lumen`                                                        | `auto`     |
| `accent`         | `indigo`, `iris`, `flux`, `synth`, `alarm`, `flare`, `volt`, `matrix`, `circuit`, `ice`, `arc`, `steel` | none       |
| `flavorSelect`   | `true`, `false`                                                                                         | `true`     |
| `expressiveCode` | `true`, `false`                                                                                         | `true`     |

`flavors.dark` is the flavor Auto uses when the system prefers dark, and the flavor Starlight's
"Dark" choice maps to. `defaultFlavor` applies when the visitor has no stored choice. `accent`
re-points the primary color (links, active states, focus rings). Without it, the palette default
(indigo) applies. Accent swaps affect the UI, not the syntax colors.

## Flavor runtime and selector

The ThemeProvider override inlines a script in `<head>` that runs before first paint. The script
reads the stored preference (`localStorage["nyxwire-flavor"]`: `auto`, `abyss`, `nocturne`,
`twilight` or `lumen`) and resolves Auto through `prefers-color-scheme`. It then sets several
attributes on `<html>`:

- `data-flavor`, which the Nyxwire tokens and the code themes read;
- `data-theme` (`dark` or `light`), which Starlight reads;
- `data-accent` and `color-scheme`.

It also keeps `<meta name="theme-color">` on the active flavor's base color. This is the same
runtime as `@nyxwire/astro`, so the preference is shared with Astro pages and Vue's `useFlavor`:

```js
window.nyxwire.setFlavor('abyss')
document.addEventListener('nyxwire:flavor', ({ detail }) => {
  console.log(detail.flavor, detail.resolved, detail.theme, detail.accent)
})
```

The ThemeSelect override renders Starlight's own select, wrapped in `<nw-starlight-flavor-select>`,
with Auto and the four flavors. It is labelled through Starlight's UI strings
(`themeSelect.accessibleLabel`, `themeSelect.auto`) and keeps native keyboard behavior. Its width
grows to fit long localized labels. The header and mobile-menu instances stay in sync, and the
stored flavor is shown before first paint.

`window.StarlightThemeProvider.updatePickers()` stays available for Starlight-compatible code.
With `flavorSelect: false`, Starlight's dark/light/auto select keeps working: its choices map to
`flavors.dark`, `flavors.light` and Auto. The plugin mirrors the preference into Starlight's
`starlight-theme` key. A visitor's earlier Starlight dark/light choice is adopted once, when no
flavor has been stored yet.

## Expressive Code

Unless you pass `expressiveCode: false` (to the plugin or to Starlight), the plugin configures:

- `themes`: one VS Code theme object per flavor, the configured dark flavor first, generated from
  `@nyxwire/palette` `syntaxRoles` (keywords flux, strings matrix, comments italic overlay2, and
  so on). Syntax ink is lifted to at least 5.5:1 on each flavor's dimmest code surface.
- `themeCssSelector`: each theme applies under `[data-flavor='<flavor>']`, so code blocks switch
  with the flavor, not just with dark/light. `useStarlightDarkModeSwitch`,
  `useStarlightUiThemeColors` and `useDarkModeMediaQuery` are turned off accordingly.
- `styleOverrides`: these point code backgrounds, borders, frames, title bars, copy buttons and
  text markers at CSS variables (`var(--nw-canvas-sunken)`, `var(--nw-line)`, `var(--nw-panel)`,
  `var(--nw-font-mono)`, `var(--nw-radius-lg)`), so code blocks follow the active flavor and accent
  at runtime.
- `minSyntaxHighlightingColorContrast: 4.5`: the generated themes already meet a stricter bar, so
  this WCAG AA floor only affects themes you supply.

Your own Expressive Code options win. User `themes` replace the generated ones, and the flavor
selector is then dropped. User `styleOverrides` are merged over the plugin's, per group for
`frames` and `textMarkers`. Everything except `themeCssSelector` is plain JSON. If you render
`<Code>` components and Expressive Code asks for an `ec.config.mjs`, move the plugin's
Expressive Code options there with `createExpressiveCodeOptions`.

The themes are also exported for other Expressive Code or Shiki setups:

```js
import {
  createCodeThemes,
  createExpressiveCodeTheme,
  nyxwireDark,
  nyxwireLight,
} from '@nyxwire/starlight'

const twilightTheme = createExpressiveCodeTheme('twilight') // raw palette colors
const rendered = createCodeThemes('abyss') // contrast-adjusted, one per flavor
```

## Tailwind in Starlight

`@astrojs/starlight-tailwind` is optional. To use Nyxwire's Tailwind theme and the Vue
components on a Starlight site, add a global stylesheet to `customCss`. It loads after the
plugin's stylesheet:

```css
/* src/styles/global.css */
@layer base, starlight, theme, components, utilities;
@import 'tailwindcss/theme.css' layer(theme);
@import 'tailwindcss/utilities.css' layer(utilities);
@import '@nyxwire/tailwind';
@import '@nyxwire/vue/tailwind.css';

@layer base {
  *,
  ::before,
  ::after {
    border: 0 solid;
  }
}
```

Tailwind's preflight is left out on purpose: Starlight ships its own reset.

## Customizing

`styles.css` declares the page's layer order:
`base < starlight (base, reset, core, content, components, utils, nyxwire) < theme < nyxwire-print < components < utilities`.

- Starlight variables (`--sl-color-*`, `--sl-shadow-*`, `--sl-font`, `--sl-font-mono`, the
  `--sl-text-*` scale and line heights) are mapped to Nyxwire tokens in unlayered CSS
  (`src/theme-bridge.css`). Override them in your own unlayered CSS, which loads later and wins.
- Component restyles (`src/chrome.css`, `src/prose.css`, `src/content-components.css` and the rules
  in `styles.css`) live in `@layer starlight.nyxwire`. Any unlayered rule, or a rule in a later
  layer such as Tailwind's `utilities`, overrides them.
- To restyle Starlight and Nyxwire components together, change colors at the token level
  (`--nw-primary`, `--nw-canvas`, and so on). A nested `data-flavor` or `data-accent` attribute
  scopes a region to another flavor or accent.
- The theme carries Nyxwire's motifs: a wire-gradient header edge, wire-bordered cards and link
  cards, cut-corner asides, glass surfaces, and gradient hero titles.
- Printing uses the Lumen palette, matching Starlight's light print stylesheet. Component restyles
  apply to screens only.
- Transitions respect `prefers-reduced-motion`. In forced-colors mode, cards and asides fall back
  to system borders, and the current page and selected tab get an outline.

## API

The package root exports:

- the default plugin, also named `nyxwireStarlight`;
- options: `normalizeStarlightOptions` and `NyxwireStarlightOptionsError`;
- config: `createConfigUpdate`, plus the specifiers `PACKAGE_NAME`, `STYLES_ENTRY`,
  `THEME_PROVIDER_COMPONENT` and `THEME_SELECT_COMPONENT`;
- Expressive Code: `createExpressiveCodeOptions`, `mergeStyleOverrides`,
  `expressiveCodeStyleOverrides` and `MIN_SYNTAX_CONTRAST`;
- code themes: `createExpressiveCodeTheme`, `createCodeTheme`, `createCodeThemes`,
  `flavorThemeSelector`, `nyxwireDark`, `nyxwireLight` and `TOKEN_SCOPES`;
- runtime: `buildThemeProviderScript`, `createThemeRuntime`, `createRuntimeIntegration`,
  `RUNTIME_MODULE_ID` and `STARLIGHT_THEME_STORAGE_KEY`;
- types: `NyxwireStarlightOptions`, `NyxwireStarlightConfig`,
  `NyxwireExpressiveCodeTheme`, `ExpressiveCodeTokenColor`, `TokenRoleName`,
  `StarlightConfigUpdate`, `StarlightThemeRuntime`, `StarlightThemeBridgeConfig`, `AccentName`,
  `DarkFlavorName` and `FlavorName`.

Other entry points: `@nyxwire/starlight/styles.css` and
`@nyxwire/starlight/components/{ThemeProvider,ThemeSelect}.astro`.

## Verification

```sh
pnpm build:starlight
pnpm --filter @nyxwire/starlight test
pnpm --filter @nyxwire/starlight typecheck
pnpm build:docs
```

`test/fixture` is a minimal Starlight site using the plugin (`pnpm exec astro build --root
test/fixture` from the package directory). The docs app (`apps/docs`) is the end-to-end surface:
its `/starlight/kitchen-sink/` page exercises every Starlight component and Markdown element with
this theme, and its `ec.config.mjs` shows the Expressive Code setup that `<Code>` components need.

## For AI agents

This package ships Markdown docs for its exact version in `dist/docs/`, so coding agents can read the API instead of guessing it. Run `npx @nyxwire/cli agents-md` in your project to index them in `AGENTS.md`; [AI tools](https://nyxwire.dissidence.ovh/getting-started/ai/) also covers the agent skill, the MCP server and llms.txt.
