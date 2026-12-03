# @nyxwire/css

Nyxwire for plain HTML: flavored design tokens, local variable fonts, a reset, typography, and `nw-*` components. The styles do not require a framework or client-side JavaScript. Use native HTML interactions where available, or bring your own behavior for custom widgets.

```sh
pnpm add @nyxwire/css
```

## Entry points

| Import                        | Contents                                                                   |
| ----------------------------- | -------------------------------------------------------------------------- |
| `@nyxwire/css`                | All styles, with the layer order declared first                            |
| `@nyxwire/css/tokens.css`     | Four palette scopes, semantic roles, and design scales                     |
| `@nyxwire/css/fonts.css`      | Local `@font-face` rules for Space Grotesk, Inter, and Martian Mono        |
| `@nyxwire/css/base.css`       | Element defaults, typography and prose, focus rings, and shared motion     |
| `@nyxwire/css/components.css` | Layout primitives and the `nw-*` component classes                         |
| `@nyxwire/css/utilities.css`  | Cut, wire, glow, scanlines, circuit grid, glitch, and visually hidden text |
| `@nyxwire/css/fonts/*`        | Bundled WOFF2 assets                                                       |
| `@nyxwire/css/src/*`          | Unbundled CSS sources                                                      |

```css
/* Everything */
@import '@nyxwire/css';

/* Or choose entries; start with tokens for variables the other styles use. */
@layer theme, base, components, utilities;
@import '@nyxwire/css/tokens.css';
@import '@nyxwire/css/base.css';
@import '@nyxwire/css/components.css';
```

The shared cascade order is `theme, base, components, utilities`. For example, a utility can override a component without `!important`. The bundled font rules reference relative URLs and do not request fonts from a CDN. In TypeScript, `import '@nyxwire/css'` is typed as a side-effect import.

## Flavors and accents

```html
<html lang="en" data-flavor="nocturne" data-theme="dark">
  <section data-flavor="lumen" data-theme="light">
    <div data-accent="synth">A Synth primary accent inside a light island</div>
  </section>
</html>
```

- `data-flavor`: `nocturne`, `abyss`, and `twilight` are dark; `lumen` is light. Without an explicit root flavor, Nyxwire defaults to Nocturne or selects Lumen for a light system preference. Flavor scopes can nest.
- `data-theme`: set `light` or `dark` alongside `data-flavor` when integrating with a consumer that reads the theme, such as Starlight. CSS palette selection uses `data-flavor`.
- `data-accent`: choose `indigo`, `iris`, `flux`, `synth`, `alarm`, `flare`, `volt`, `matrix`, `circuit`, `ice`, `arc`, or `steel`. The choice becomes `--nw-primary` and retints the focus ring in that scope. The link token remains Iris.

The CSS does not persist preferences. The optional flavor runtime in `@nyxwire/astro` sets the attributes and uses `nyxwire-flavor` as its default storage key.

## Tokens

| Group        | CSS custom properties                                                                                                                                                             |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Palette      | `--nw-crust`, `--nw-mantle`, `--nw-base`, `--nw-surface0..2`, `--nw-overlay0..2`, `--nw-subtext0..1`, `--nw-text`, the twelve accents, matching `-rgb` channels, `--nw-on-accent` |
| Surfaces     | `--nw-canvas`, `--nw-canvas-subtle`, `--nw-canvas-sunken`, `--nw-panel`, `--nw-panel-hover`, `--nw-panel-active`                                                                  |
| Ink          | `--nw-fg`, `--nw-fg-muted`, `--nw-fg-subtle`, `--nw-fg-faint`, `--nw-fg-disabled`                                                                                                 |
| Lines        | `--nw-line`, `--nw-line-strong`, `--nw-line-bright`                                                                                                                               |
| Intents      | `--nw-primary`, `--nw-secondary`, `--nw-tertiary`, `--nw-info`, `--nw-success`, `--nw-warning`, `--nw-danger`, with `--nw-on-*` and `--nw-*-soft` counterparts                    |
| Interactions | `--nw-ring`, `--nw-ring-width`, `--nw-ring-offset`, `--nw-link`, `--nw-selection`, `--nw-backdrop`, `--nw-glass`, `--nw-soft-ink`                                                 |
| Type         | `--nw-font-display`, `--nw-font-sans`, `--nw-font-mono`, `--nw-text-2xs..7xl`, `--nw-leading-*`, `--nw-tracking-*`                                                                |
| Space        | `--nw-space-*` (0.25rem grid and fractional steps), `--nw-control-xs/sm/md/lg`                                                                                                    |
| Shape        | `--nw-radius-xs..2xl`, `--nw-radius-full`, `--nw-shadow-sm/md/lg`, `--nw-cut`                                                                                                     |
| Effects      | `--nw-glow-color`, `--nw-glow-sm/md/lg`, `--nw-glow-text`, `--nw-gradient-wire`, `--nw-scanlines`, `--nw-grid-size`, `--nw-grid-line`                                             |
| Motion       | `--nw-duration-instant..slower`, `--nw-ease-standard/out/in/in-out/back`                                                                                                          |
| Layers       | `--nw-z-dropdown`, `--nw-z-sticky`, `--nw-z-overlay`, `--nw-z-modal`, `--nw-z-popover`, `--nw-z-toast`, `--nw-z-tooltip`                                                          |

Set `--nw-glow-color` on a surface to retint its glow. Glow is quieter in Lumen. Decorative motion respects `prefers-reduced-motion`.

## Components

Use the base class with its documented modifiers, for example `nw-btn nw-btn-outline nw-btn-info nw-btn-sm`. Parts such as `nw-card-title` and `nw-hud-status` are classes on separate elements. Classes do not add roles, labels, or behavior.

| Files                                         | Classes and behavior                                                                                                                                         |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `btn.css`                                     | `nw-btn`, solid/soft/outline/ghost/link, intents and sizes, `nw-btn-icon`, `nw-btn-block`, `nw-btn-group`; `aria-busy="true"` for loading                    |
| `field.css`, `input.css`, `select.css`        | `nw-field`, `nw-label`, `nw-field-hint`, `nw-field-error`, `nw-choice`, `nw-input` (including `<textarea>`), `nw-select`, `nw-input-group`, `nw-input-addon` |
| `checkbox.css`, `switch.css`, `slider.css`    | `nw-checkbox`, `nw-radio`, `nw-switch` on a checkbox with `role="switch"`, `nw-slider` on a range input                                                      |
| `card.css`, `hud.css`                         | `nw-card` for general content; `nw-hud` for framed title, status, content, and optional actions                                                              |
| `badge.css`, `chip.css`, `avatar.css`         | `nw-badge`, `nw-chip` with `nw-chip-remove`, `nw-avatar` with fallback, status and group parts                                                               |
| `alert.css`, `toast.css`                      | `nw-alert` with title, description and actions, `nw-toast` and `nw-toast-region`                                                                             |
| `table.css`, `stat.css`, `empty.css`          | `nw-table` and `nw-table-wrap`, `nw-stat`, `nw-empty`                                                                                                        |
| `progress.css`, `meter.css`                   | `nw-progress` (native `<progress>`, determinate or indeterminate), `nw-meter`                                                                                |
| `spinner.css`, `skeleton.css`, `divider.css`  | `nw-spinner`, `nw-skeleton`, `nw-divider`                                                                                                                    |
| `link.css`, `list.css`, `kbd.css`, `code.css` | `nw-link`, `nw-list`, `nw-kbd`, and code utilities including `nw-code` and `nw-pre`                                                                          |
| `tabs.css`, `accordion.css`, `steps.css`      | `nw-tabs` on ARIA tab markup, `nw-accordion` on `<details>`, `nw-steps`                                                                                      |
| `breadcrumbs.css`, `pagination.css`           | `nw-breadcrumbs`, `nw-pagination`                                                                                                                            |
| `navbar.css`, `sidenav.css`, `menu.css`       | `nw-navbar`, `nw-sidenav`, `nw-menu` and `nw-menu-item`                                                                                                      |
| `dialog.css`, `popover.css`, `tooltip.css`    | `nw-dialog` on native `<dialog>`, `nw-drawer`, `nw-popover`, `nw-tooltip`                                                                                    |
| `layout.css`                                  | `nw-container`, `nw-stack`, `nw-cluster`, `nw-grid`, `nw-sidebar`, `nw-center`, `nw-frame`, `nw-shell`, `nw-spacer`                                          |

### HUD panels

```html
<article class="nw-hud nw-hud-cut nw-hud-wire nw-hud-scanlines nw-hud-success">
  <header class="nw-hud-header">
    <h2 class="nw-hud-title">Signal relay</h2>
    <span class="nw-hud-status">Online</span>
  </header>
  <div class="nw-hud-body">Both channels are receiving a signal.</div>
  <footer class="nw-hud-footer">Last checked just now</footer>
</article>
```

- The optional `nw-hud-actions` slot sits at the end of the header. Set a text label in `nw-hud-status`; the marker alone does not communicate a state.
- `nw-hud-xs/sm/md/lg` change padding. Intents are `primary`, `secondary`, `tertiary`, `neutral`, `info`, `success`, `warning`, and `danger`.
- `nw-hud-solid` uses the sunken canvas; `nw-hud-cut`, `nw-hud-wire`, and `nw-hud-scanlines` can be combined. `nw-hud-alarm` pulses the status marker, not the text, and stops under reduced motion. Forced colors restore a plain outlined panel.
- Use `nw-hud-interactive` only on a panel that is itself a native link or button; don't nest interactive elements in it. Native `disabled` disables a button. `aria-disabled="true"` styles the panel but does not prevent navigation or events by itself.

### Forms, prose, and layout

- Use `nw-input` on native text controls and textareas, and `nw-select` on native selects, including multiple and sized listboxes. Place a checkbox, radio, or switch inside a `<label class="nw-choice">` for a clickable text row. `nw-input-group-xs/sm/md/lg` set shared heights for joined controls; attach the accessible label to the input, not its addon.
- Typography roles include `nw-display`, `nw-h1` through `nw-h6`, `nw-eyebrow`, `nw-lead`, `nw-mono`, and `nw-text-*`. For rendered Markdown or long-form HTML, wrap content in `nw-prose`. Add `nw-prose-sm` or `nw-prose-lg` for scale, `nw-prose-wide` to remove the 68ch limit, and `nw-prose-scroll` on a wrapper around a wide table.
- `nw-container` has a 72rem default maximum and responsive 1rem/1.5rem/2rem side gutters. Use `nw-container-xs/sm/md/lg/xl/prose` to choose another measure, `nw-container-fluid` to remove the maximum, `nw-container-flush` to remove the gutters, or `nw-container-start` to align to the inline start. Override the measure with `--nw-container-max` or the gutter with `--nw-container-pad`.

Utilities include `nw-cut`, `nw-wire`, `nw-wire-glow`, `nw-glow-sm/md/lg`, `nw-glow-<intent>`, `nw-text-glow`, `nw-scanlines`, `nw-grid-bg`, `nw-glitch`, and `nw-sr-only`. The cut and wire treatments use `--nw-fill`; put the circuit grid on a separate wrapper because these treatments set the background.

## Demo pages

From the repository root, run `pnpm build:css`, then serve `packages/css/` over HTTP or open the HTML pages from disk. `demo/index.html` shows foundations, `demo/components-a.html` shows actions, forms and HUD panels, `demo/components-b.html` shows navigation and content, and `demo/components-c.html` shows overlays and data. Each page lets you change flavor and accent.

## For AI agents

This package ships Markdown docs for its exact version in `dist/docs/`, so coding agents can read the API instead of guessing it. Run `npx @nyxwire/cli agents-md` in your project to index them in `AGENTS.md`; [AI tools](https://nyxwire.dissidence.ovh/getting-started/ai/) also covers the agent skill, the MCP server and llms.txt.

## Development

```sh
pnpm build:css
pnpm --filter @nyxwire/css test
pnpm --filter @nyxwire/css typecheck
```

The build produces six stylesheets and copies the WOFF2 assets into `dist/fonts/`. Lightning CSS targets Chrome 111, Firefox 128, Safari 16.4, and iOS Safari 16.4. The tests inspect compiled stylesheets, so run the build before the test suite.
