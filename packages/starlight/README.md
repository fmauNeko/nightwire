# @nightwire/starlight

Nightwire’s four flavors for Starlight documentation sites, with locally bundled Nightwire fonts and matching Expressive Code syntax highlighting.

```js
// astro.config.mjs
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import nightwire from '@nightwire/starlight'

export default defineConfig({
  integrations: [
    starlight({
      title: 'Project documentation',
      plugins: [nightwire({ defaultFlavor: 'nocturne', accent: 'indigo' })],
    }),
  ],
})
```

| Option          | Default    | Meaning                                                                                                                                                              |
| --------------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `defaultFlavor` | `nocturne` | Initial flavor when the visitor has no saved choice and does not prefer a light color scheme. Accepts `abyss`, `nocturne`, `twilight`, or `lumen`.                   |
| `accent`        | `indigo`   | Initial UI accent. Accepts any Nightwire palette accent: `indigo`, `iris`, `flux`, `synth`, `alarm`, `flare`, `volt`, `matrix`, `circuit`, `ice`, `arc`, or `steel`. |

The theme select uses Starlight’s localized accessible label and native keyboard controls. It remembers the visitor’s choice through `@nightwire/astro` and uses `lumen` for a light system preference until a visitor chooses a flavor. Starlight continues to see `data-theme="light"` for Lumen and `data-theme="dark"` for the other three flavors. `data-flavor` is the Nightwire and Expressive Code selector.

The plugin supplies `ThemeProvider` and `ThemeSelect` and adds the early script to Starlight’s `head` entries; a custom `Head` must still render those entries. Other component overrides are preserved. Site `customCss` is loaded after Nightwire for local customization. The plugin owns Expressive Code themes and selectors, preserves unrelated Expressive Code options, and respects `expressiveCode: false`. Accent swaps affect the UI, not the syntax roles.

## Development

After building the workspace dependencies, run `pnpm --filter @nightwire/starlight build`, `pnpm --filter @nightwire/starlight test`, and `pnpm --filter @nightwire/starlight typecheck`. To build the sample documentation surfaces from the package directory, run `pnpm exec astro build --root test/fixture`.
