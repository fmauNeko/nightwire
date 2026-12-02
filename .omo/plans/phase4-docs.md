# Phase 4 brief: apps/docs (Starlight site themed by @nightwire/starlight)

Starts only after @nightwire/vue and @nightwire/starlight are verified and committed.

## Pre-scaffold (orchestrator, before the run)
- apps/docs/package.json: deps astro, @astrojs/starlight, @astrojs/vue, @astrojs/mdx, vue, tailwindcss, @tailwindcss/vite,
  @nightwire/{palette,css,tailwind,vue,astro,starlight} workspace:*; devDeps @astrojs/check, typescript.
- One `pnpm install` from a background shell (the eval write hook re-tabs files changed during a cell).

## Node `docs` (category deep-low, load_skills frontend)
Write only apps/docs/** (no dependency edits). Deliver:
- astro.config.mjs: starlight({ title: 'Nightwire', plugins: [nightwireStarlight()] }), vue() integration, tailwind vite plugin.
- Pages: Getting started (installation per package), Foundations (palette with live swatches from @nightwire/palette,
  flavors, color roles, typography, spacing/radii, motion, motifs: cut, wire, glow, scanlines, grid, glitch),
  CSS components (one page per group with live nw-* examples), Tailwind (theme tokens, variants, motif utilities, cn()),
  Vue (installation, provider, Nw* components rendered as Vue islands client:visible), Astro (integration, Layout,
  FlavorSelect), Starlight (plugin options).
- Scripts: dev, build, preview, check (astro check).
VERIFY: `pnpm --filter docs build` and `pnpm --filter docs check` exit 0; dist/index.html exists; at least one page
hydrates a Vue island.

## Orchestrator QA after the run
- Serve apps/docs/dist (vite preview or a static server), screenshot home, a foundations page, a CSS component page and
  a Vue page at 1440 and 390 in nocturne and lumen; scrollWidth probe = 0; flavor select switches data-flavor;
  Vue island interactive (open a dialog, Escape closes it).
- Commit per package; then final full `pnpm -r build && pnpm -r test && pnpm -r typecheck && pnpm check:contrast`.
