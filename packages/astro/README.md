# @nightwire/astro

Astro integration for Nightwire: injects `@nightwire/css`, sets the flavor on `<html>` before first paint, and ships a `Layout` and an accessible `FlavorSelect`.

## Setup

```js
// astro.config.mjs
import { defineConfig } from 'astro/config'
import nightwire from '@nightwire/astro'

export default defineConfig({
  integrations: [nightwire({ defaultFlavor: 'nocturne', accent: 'indigo' })],
})
```

| Option          | Default      | Description                                                                                          |
| --------------- | ------------ | ---------------------------------------------------------------------------------------------------- |
| `defaultFlavor` | `'nocturne'` | `abyss`, `nocturne`, `twilight` or `lumen`; used when nothing is stored and the system prefers dark. |
| `accent`        | none         | Any palette accent; sets `data-accent` on `<html>`. Omit it to keep indigo.                          |
| `persist`       | `true`       | Remember the visitor's choice in localStorage (`nightwire-flavor`, `nightwire-accent`).              |
| `css`           | `true`       | Import `@nightwire/css` on every page. Set `false` to import stylesheets yourself.                   |

Invalid options throw a `NightwireOptionsError` naming the option, the accepted values and what was received.

## Flavor resolution

The integration adds a small inline script to `<head>` (`injectScript('head-inline')`), so the flavor is set before the page paints:

1. a valid stored flavor (`localStorage["nightwire-flavor"]`), otherwise
2. `lumen` when `prefers-color-scheme: light` matches, otherwise
3. `defaultFlavor`.

Until the visitor picks a flavor, the page follows system color-scheme changes. Blocked storage falls back to the same rules.

## Runtime API

```ts
window.nightwire?.setFlavor('twilight')
window.nightwire?.getFlavor() // 'twilight'
window.nightwire?.setAccent('volt') // null removes data-accent
window.nightwire?.getAccent()

document.addEventListener('nightwire:flavor', (event) => {
  event.detail // { flavor, accent }
})
```

Importing anything from `@nightwire/astro` (even `import type {} from '@nightwire/astro'`) adds the `window.nightwire` and event typings.

## Components

```astro
---
import Layout from '@nightwire/astro/components/Layout.astro'
import FlavorSelect from '@nightwire/astro/components/FlavorSelect.astro'
---

<Layout title="Docs" description="Nightwire docs">
  <FlavorSelect label="Theme" />
</Layout>
```

- `Layout`: the document shell. `flavor` and `accent` are server-rendered on `<html>`; the flavor script replaces them with the visitor's choice. It also provides `lang`, `title`, `description`, `class` (on `<body>`) and a `head` slot.
- `FlavorSelect`: a segmented control made of native buttons with `aria-pressed`, a roving tabindex and Arrow/Home/End keys. Labels come from the palette's flavor names. The active option is highlighted from the `<html>` attribute before hydration and stays in sync through the `nightwire:flavor` event.
- `FlavorScript`: the same inline script, for pages that do not use the integration. Put it in `<head>`; it takes `defaultFlavor`, `accent` and `persist`.
