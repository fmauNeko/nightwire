# Nightwire

An indigo neon design system for web apps: one palette, four flavors, and (next) matching implementations for plain CSS, Tailwind CSS v4, Vue 3, Astro and Starlight.

## Flavors

| Flavor             | Mood                         | Base      | Text      | Primary (indigo) |
| ------------------ | ---------------------------- | --------- | --------- | ---------------- |
| Abyss              | Near-black indigo, for HUDs  | `#080720` | `#f0f1f7` | `#848fff`        |
| Nocturne (default) | Deep electric indigo         | `#14093e` | `#f2f3fa` | `#848fff`        |
| Twilight           | Dusky violet-indigo, softest | `#271a4b` | `#f5f4fa` | `#848fff`        |
| Lumen              | Lavender daylight, light     | `#eae6ff` | `#1f0e47` | `#4940d7`        |

Every flavor has 24 colors: 12 neutrals (`crust` to `text`) and 12 accents (indigo, iris, flux, synth, alarm, flare, volt, matrix, circuit, ice, arc, steel).

## Packages

| Package                                   | What it gives you                                                                         |
| ----------------------------------------- | ----------------------------------------------------------------------------------------- |
| [`@nightwire/palette`](packages/palette)  | The colors as TS, JSON and CSS variables, semantic and syntax roles, and the contrast gate |

## Development

Requirements: Node.js 22.18 or newer and pnpm 10.

```sh
pnpm install
pnpm check:contrast # contrast, accent distance and identity gate
pnpm preview        # regenerate packages/palette/preview/index.html
pnpm test
pnpm build
```

Open `packages/palette/preview/index.html` in a browser to review every flavor.
