# Nightwire implementation plan (binding for every worker)

Repo: `D:\Code\design-system` (pnpm 10 workspace, Node 26, `type: module`, TS run natively with `node file.ts`).
Reference architecture (read freely, NEVER copy its visual identity or names): static-bloom at
`D:\code\open77-project\design-system` (packages/palette, css, tailwind, vue, astro, starlight, apps/docs).
The accepted palette lives in `packages/palette` (DO NOT change any hex value in `src/palette.ts`).

## Identity (what makes Nightwire not Static Bloom)

- Name `Nightwire`, npm scope `@nightwire/*`, CSS custom properties `--nw-*`, classes `nw-*`, Vue components `Nw*`.
- Flavors: `abyss`, `nocturne` (default), `twilight`, `lumen` (light). Select with `data-flavor` on any element
  (nested scopes re-resolve). Swap the primary accent with `data-accent="<accent name>"`.
- 12 neutrals: crust, mantle, base, surface0, surface1, surface2, overlay0, overlay1, overlay2, subtext0, subtext1, text.
  12 accents: indigo, iris, flux, synth, alarm, flare, volt, matrix, circuit, ice, arc, steel.
- Roles: canvas=base, canvas-subtle=mantle, canvas-sunken=crust, panel=surface0, panel-hover=surface1,
  panel-active=surface2, fg=text, fg-muted=subtext1, fg-subtle=subtext0, fg-faint=overlay2, fg-disabled=overlay1,
  line=overlay0, line-strong=overlay1, line-bright=overlay2, primary=indigo, secondary=synth, tertiary=ice,
  info=arc, success=matrix, warning=volt, danger=alarm, ring=indigo, link=iris. Every intent X also has
  `--nw-on-X` (= on-accent: crust in dark flavors, base in lumen) and `--nw-X-soft` (16% mix over transparent).
- Typography: display `Space Grotesk Variable`, body `Inter Variable`, mono `Martian Mono Variable`
  (`@fontsource-variable/space-grotesk`, `@fontsource-variable/inter`, `@fontsource-variable/martian-mono`; if one
  does not exist on npm, fall back to `@fontsource-variable/jetbrains-mono` for mono and say so). Fonts are bundled locally.
- Signature motifs:
  1. **Cut corners**: chamfer via `clip-path: polygon(...)` sized by `--nw-cut` (default `10px`) on the
     top-right and bottom-left corners. Utility `.nw-cut`, opt-in variants `.nw-btn-cut`, `.nw-card-cut`.
     Glow on cut elements uses `filter: drop-shadow(...)`, since clip-path clips box-shadow.
  2. **Wire edge**: `--nw-gradient-wire: linear-gradient(135deg, var(--nw-primary), var(--nw-secondary))`; utility
     `.nw-wire` draws a 1px gradient border (padding-box/border-box background trick) and `.nw-wire-glow` adds bloom.
  3. **Neon glow**: `--nw-glow-color` (defaults to primary) + `--nw-glow-sm|md|lg` shadows; utilities `.nw-glow-*`,
     `.nw-text-glow`. Glows are quieter in lumen (scale by `--nw-flavor-dark`).
  4. **Scanlines and grid**: `.nw-scanlines` (overlay pseudo-element), `.nw-grid-bg` (32px circuit grid lines).
  5. **Glitch**: `.nw-glitch` text effect on hover/focus, disabled under `prefers-reduced-motion: reduce`.
- Radii: xs 2px, sm 4px, md 8px, lg 12px, xl 16px, 2xl 24px, full. Control heights: xs 1.75rem, sm 2rem, md 2.5rem, lg 3rem.
- Accessibility: every interactive class has a visible `:focus-visible` ring (`--nw-ring`, 2px, offset 2px),
  disabled states, `prefers-reduced-motion` respected, forced-colors fallbacks where borders vanish.

## Package `@nightwire/palette` (exists)
Its CSS output (`dist/css/palette.css`) must expose per flavor: `--nw-<color>` hex, `--nw-<color>-rgb` channels,
`--nw-flavor-dark: 1|0`, `--nw-on-accent`, and `[data-accent="<accent>"]` scopes that set `--nw-accent` to that color
(default `--nw-accent: var(--nw-indigo)`). Semantic roles move OUT of the palette CSS into `@nightwire/css` semantic.css.

## Package `@nightwire/css` (phase 1)
`packages/css`: `src/index.css` (`@layer theme, base, components, utilities;` then imports), `src/tokens.css`
(imports palette css + semantic.css; fonts, type scale, leading, tracking, space 0.25rem grid, radii, blur, motion
durations/easings, z-index, ring geometry, glow, gradients, cut size), `src/semantic.css` (roles re-declared on
`:root, [data-flavor], [data-accent]`, primary = `var(--nw-accent)`), `src/fonts.css`, `src/base.css`
(modern reset, body, selection, scrollbars, focus), `src/typography.css` (`.nw-display`, `.nw-h1`-`.nw-h6`, `.nw-lead`,
`.nw-text-*`, `.nw-eyebrow`, `.nw-mono`, `.nw-prose`), `src/motion.css`, `src/utilities.css` (motifs above + sr-only),
`src/components/index.css` importing every component file listed below, `scripts/build.ts` (lightningcss bundle,
copy font files to `dist/fonts`, outputs `dist/nightwire.css`, `tokens.css`, `fonts.css`, `base.css`,
`components.css`, `utilities.css`), `nightwire.d.ts`, `test/*.test.ts` (vitest, assert built CSS), and `demo/*.html`
static pages importing `../dist/nightwire.css` with a flavor switcher.
Component class model (mirror later in Vue `tailwind-variants`): base class `nw-<c>`; intent `nw-<c>-<intent>`
(primary, secondary, tertiary, neutral, info, success, warning, danger) sets private vars `--_intent/--_on/--_soft`;
variant `nw-<c>-<variant>` (solid default, soft, outline, ghost, link where meaningful); size `nw-<c>-<xs|sm|md|lg>`.
Component files (one file each in `src/components/`):
- Group A, actions and forms: btn.css (incl. icon button `.nw-btn-icon`, `.nw-btn-group`), badge.css, chip.css, card.css,
  alert.css, field.css (label, hint, error), input.css (input, textarea, input-group with addons), select.css,
  checkbox.css (checkbox + radio), switch.css, slider.css.
- Group B, navigation, layout, content: link.css, tabs.css, breadcrumbs.css, pagination.css, menu.css, navbar.css,
  sidenav.css, kbd.css, divider.css, layout.css (container, stack, cluster, grid), code.css, avatar.css, list.css.
- Group C, overlays, feedback, data: dialog.css (incl. drawer), popover.css, tooltip.css, toast.css, progress.css,
  meter.css, spinner.css, skeleton.css, table.css, accordion.css, stat.css, empty.css, steps.css.

## Package `@nightwire/tailwind` (phase 2)
CSS-first Tailwind v4 theme (`@theme` mapping `--color-*`, `--font-*`, `--radius-*`, shadows, animations to `--nw-*`),
`@custom-variant` per flavor (`abyss:`, `nocturne:`, `twilight:`, `lumen:`, `dark:` = any dark flavor), motif
utilities (`@utility cut`, `wire`, `glow-*`, `text-glow`, `scanlines`, `grid-bg`, `glitch`), `cn()` = tailwind-merge
configured for the custom utilities, README, tests, demo built with the Tailwind CLI.

## Package `@nightwire/vue` (phase 3)
Vue 3.5 + Reka UI + tailwind-variants, styled only with the Tailwind theme, `Nw*` components covering every css
component plus composites (Combobox, DatePicker, ColorPicker, CommandPalette, DataTable, Toaster, FlavorSelect,
Provider), dev showcase, vitest browser tests, vue-tsc typecheck, library build with Vite.

## Packages `@nightwire/astro` + `@nightwire/starlight`, app `apps/docs` (phase 4)
Astro integration (flash-free flavor script, Layout, FlavorSelect), Starlight plugin theming every surface (sidebar,
header, search, asides, cards, tabs, code via Expressive Code themes generated from the palette syntax roles),
four-flavor select; docs site documenting foundations, CSS components, Tailwind, Vue (as islands) and Astro.

## Global rules for workers
- Stay inside your declared write scope. Never edit `packages/palette/src/palette.ts` colors.
- Add dependency versions to the `catalog:` in `pnpm-workspace.yaml` only when your prompt says you own it.
- Every package: `build`, `test`, `typecheck` scripts that pass. Run them before reporting.
- No comments that restate code; keep necessary ones (non-obvious workarounds).
- Report: files written, commands run with their exit codes, anything you could not do.
