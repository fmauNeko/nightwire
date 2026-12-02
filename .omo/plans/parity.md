# Nightwire parity plan (binding for every worker)

Goal: Nightwire offers everything static-bloom offers, with the same breadth and the same depth of tests,
docs and READMEs, in Nightwire's own identity. Parity means capability and coverage, never copied looks.

- Nightwire repo: `D:\Code\design-system` (pnpm 10, Node 26, `type: module`). Identity rules:
  `D:\Code\design-system\.omo\plans\nightwire.md` (names, flavors, roles, motifs, fonts). Read it first.
- Reference (read-only, never edit): static-bloom at `D:\code\open77-project\design-system`.

## Name mapping (static-bloom -> Nightwire)

| static-bloom | Nightwire |
| --- | --- |
| `@static-bloom/*`, `StaticBloom*`, `staticBloom` | `@nightwire/*`, `Nightwire*`, `nightwire` |
| `Sb*` components, `sb-*` classes, `--sb-*` vars | `Nw*`, `nw-*`, `--nw-*` |
| flavors midnight (default), dusk, blackout, daybreak (light) | nocturne (default), twilight, abyss, lumen (light) |
| primary plasma, secondary ultraviolet, info ion, success acid, warning sodium, danger laser | primary indigo, secondary synth, tertiary ice, info arc, success matrix, warning volt, danger alarm |
| motifs: brackets, bloom gradient, glass, glow, scanlines, static grain | cut corners, wire gradient, glass, glow, scanlines, circuit grid, glitch (no grain) |
| storage key `static-bloom:flavor`, event `static-bloom:flavor-change` | `nightwire-flavor`, `nightwire:flavor` (already shipped in @nightwire/astro) |

## Excluded (OPEN//77-specific)

`apps/playground`, the docs pages under `open77/`, README sections about in-game pages, the OPEN//77 resource
template and in-game browser caveats. The static-bloom docs showcase (a NIGHT//SHIFT RP landing page) is NOT
copied: Nightwire gets its own generic showcase page instead (a fictional product landing that uses the system).

## Rules for every worker

1. Write ONLY your declared scope. Never edit `pnpm-workspace.yaml`, `pnpm-lock.yaml`, the root `package.json`,
   or another package. No dependency changes: every needed dependency is installed (reka-ui 2.11 has every
   primitive static-bloom wraps; `@internationalized/date`, `@vueuse/core`, `@lucide/vue`, `tailwind-variants`,
   `tailwind-merge` are present).
2. Read the static-bloom counterpart of everything you build (source, tests, README) and match its coverage,
   behavior, accessibility and test strategy. Do not copy its colors, names or visual motifs.
3. Concurrent builds: use the locked root scripts `pnpm build:css`, `pnpm build:tailwind`, `pnpm build:vue`,
   `pnpm build:astro`, `pnpm build:starlight`, `pnpm build:docs` whenever another worker may build the same
   package. Package-local `pnpm --filter <pkg> test|typecheck` is fine.
4. Format what you write: `pnpm exec prettier --write <your paths>` (2-space indent, single quotes, no semis).
5. Keep comments only where they explain a non-obvious constraint. No placeholder or stub deliverables.
6. Report: files changed (grouped), every verification command with its exit code, anything not done and why.

## Gap list per package

### Root (orchestrator, done in P0)
`biome.json`, `scripts/with-lock.mjs`, locked `build:*` scripts, `dev:docs`, `dev:vue`.

### @nightwire/palette
- `src/index.ts` public API like static-bloom's: a `flavors` list of `Flavor` objects (`id`, `name`, `order`,
  `dark`, `onAccent`, `colors` keyed by color name with `ColorFormat` = `name`, `label`, `order`, `accent`,
  `hex`, `rgb`, `hsl`, `oklch`), plus every other export static-bloom's index has. Keep existing exports.
- Tests like static-bloom's four files: gate with a deliberately bad fixture (exact rule names, check CLI exit
  codes 0 and 1), outputs (generated JSON/JS equal the TS export; CSS scopes; default + light fallback;
  base RGB channels preserved), smoke (four ordered flavors x 24; dark flavors share accents; roles map to
  real tokens; syntax roles keep comment italics).
- `README.md` with static-bloom's sections. Keep Nightwire's `preview` script and page.

### @nightwire/css
- HUD panel: Nightwire equivalent of `hud-panel.css` (`nw-hud`: framed panel with header label, status slot,
  corner treatment in Nightwire style: cut corners, wire edge, optional scanlines), in `components/index.css`,
  a demo section and tests.
- Audit coverage against static-bloom `forms.css` (native input, select, textarea, checkbox, radio, range,
  switch, label, choice, input group, sizes) and `prose.css` (411 lines of rich text) and `container.css`;
  fill any gap in the existing Nightwire files.
- `README.md` with static-bloom's sections minus "In-game pages".

### @nightwire/tailwind
- Utilities static-bloom has that Nightwire lacks, in Nightwire terms: gradient background/text (`bg-wire`,
  `text-wire`), `glass`, `animate-*` for the shared motion keyframes, per-color glows (`glow-<color>`,
  `text-glow-<color>` for every palette and semantic color, if not already covered). `brackets` maps to the
  existing `cut`; no grain utility.
- Extend `cn()` (tailwind-merge) for the new utilities; tests; README; demo.

### @nightwire/astro
- Feature parity with static-bloom's integration (read its `options.ts`, `flavor-script.ts`, components and
  tests); README at static-bloom's depth (options, components, runtime API, recipes).

### @nightwire/starlight
- Split like static-bloom: `config.ts` (customCss + component overrides, warning when the user already overrides
  one), `expressive-code.ts` (style overrides pointing every code surface at `--nw-*` vars + per-flavor themes),
  `runtime.ts` (virtual module `virtual:nightwire/starlight-runtime`, inline no-flash script = flavor runtime +
  Starlight bridge, theme-color meta), `theme-bridge.ts` (keeps `window.StarlightThemeProvider.updatePickers`,
  maps Starlight dark/light/auto to flavors, mirrors the `starlight-theme` storage key), `options.ts`.
- `styles.css` themed to static-bloom's depth (961 lines there, 287 here): every Starlight surface.
- Tests like static-bloom's six files (ec-themes, options, plugin, smoke, styles, theme-bridge); README.

### @nightwire/vue (largest gap)
Restructure to static-bloom's architecture (compositional families, root + parts), keeping Nightwire identity:

```
src/foundations/   NwProvider.vue, NwFlavorSelect.vue, flavors.ts, useFlavor.ts, index.ts
src/components/<family>/<component>/Nw*.vue + index.ts, src/components/<family>/index.ts
src/theme/<component>.ts (tailwind-variants configs), src/theme/shared.ts (shared slot recipes)
src/utils/cn.ts, tv.ts, index.ts; src/types.ts; src/plugin.ts (NightwirePlugin); src/index.ts
test/<family>/*.test.ts, test/foundations/*, test/ssr/*, test/helpers.ts, test/setup.ts
dev/App.vue + dev/showcase/<Family>.vue (+ dev/showcase/<family>/**)
```

Required Nw equivalents of every static-bloom component (Sb -> Nw, same part structure):

- foundations: Provider, FlavorSelect, `useFlavor`.
- actions: Alert(+Title, Description), AspectRatio, Avatar(+Fallback, Group, Image), Badge, Button, ButtonGroup,
  Card(+Header, Title, Description, Content, Footer), HudPanel, Kbd, KeyHint, Link, NeonText, Progress, Rating,
  Separator, Skeleton, Spinner, StatBar, Table(+Body, Caption, Cell, Footer, Head, Header, Row), Toggle,
  ToggleGroup(+Item), Toolbar(+Button, Link, Separator, ToggleGroup, ToggleItem).
- color: ColorArea(+Thumb), ColorField, ColorPicker, ColorSlider(+Track), ColorSwatch, ColorSwatchPicker(+Item).
- datetime: Calendar(+Cell), RangeCalendar(+Cell), DateField, DateRangeField, DatePicker, DateRangePicker,
  MonthPicker, MonthRangePicker, YearPicker, YearRangePicker, TimeField, TimeRangeField.
- forms: Checkbox, CheckboxGroup, Editable(+Area, CancelTrigger, EditTrigger, Input, Preview, SubmitTrigger),
  Field(+Description, Error, Label), Form, Input, InputGroup(+Addon), Label, NumberField(+Decrement, Increment,
  Input), PinInput(+Input), RadioGroup(+Item), Slider, Switch, TagGroup(+Item, ItemDelete, ItemText),
  TagsInput(+Clear, Input, Item, ItemDelete, ItemText), Textarea.
- selection: Autocomplete(+Anchor, Cancel, Content, Empty, Group, Input, Item, Label, Separator, Trigger),
  Combobox(+same parts), Listbox(+Content, Filter, Group, GroupLabel, Item), Select(+Content, Group, Item, Label,
  ScrollDownButton, ScrollUpButton, Separator, Trigger, Value).
- overlays: AlertDialog(+Action, Cancel, Content, Description, Footer, Header, Title, Trigger), ContextMenu(+the
  12 menu parts), Dialog(+Body, Close, Content, Description, Footer, Header, Title, Trigger), Drawer(+Close,
  Content, Description, Handle, Header, Title, Trigger), DropdownMenu(+the 12 menu parts), HoverCard(+Content,
  Trigger), Menubar(+Menu and the menu parts), Popover(+Anchor, Close, Content, Trigger), SheetContent, Toast(+
  Action, Close, Description, Title), Toaster + `useToast`, Tooltip(+Content, Trigger).
- navigation: Accordion(+Content, Item, Trigger), Breadcrumb(+Ellipsis, Item, Link, List, Page, Separator),
  Collapsible(+Content, Trigger), NavigationMenu(+Content, Indicator, Item, Link, List, Sub, Trigger, Viewport),
  Pagination(+Ellipsis, First, Last, List, ListItem, Next, Prev), ScrollArea(+Corner, Scrollbar, Thumb, Viewport),
  Splitter(Group, Panel, ResizeHandle), Stepper(+Description, Indicator, Item, Separator, Title, Trigger),
  Tabs(+Content, Indicator, List, Trigger), Tree(+Item).
- Nightwire-only components already shipped (Chip, Code, CommandPalette, DataTable, Empty, IconButton, Layout,
  List, Meter, Navbar, Sidenav, Stat, Steps) stay, moved into the closest family.

Tests: static-bloom has 13 test areas and about 250 cases (per-family browser tests, SSR renders, axe, keyboard).
Nightwire must reach the same per-family coverage. README at static-bloom's depth.

### apps/docs (after the Vue work)
Same page map as static-bloom minus `open77/`: getting-started/{introduction, installation};
foundations/{flavors, palette, color-roles, typography, spacing-elevation, effects-motion, accessibility, icons};
css-components/{index, buttons, data-display, feedback, forms, layout-typography, navigation, overlays, surfaces};
tailwind/{setup, theme-reference, utilities, merging}; vue/{index, actions, forms, selection, datetime, color,
overlays, navigation, composables}; astro/{integration, components, vue-islands}; starlight/{setup, kitchen-sink};
404; `src/content/i18n/en.json`; logos + favicon in Nightwire identity; a live Vue demo per component
(static-bloom has about 100); doc components (palette, accent, syntax and token tables, swatches, contrast gate,
flavor previews, CSS demo frame with native behaviors, merge and tv examples); a generic showcase page.

## Phases (each verified, committed and pushed by the orchestrator)

- P0 root tooling - orchestrator.
- P1 run `nightwire-parity-p1`: palette, css, tailwind, astro-starlight, vue-foundation (parallel, disjoint).
- P2 run `nightwire-parity-p2`: one node per Vue family (actions, forms, selection, datetime, color, overlays,
  navigation), parallel and disjoint.
- P3 run `nightwire-parity-p3`: docs nodes on a pre-scaffolded sidebar with stub pages.
- P4 orchestrator: inventory re-run, full verification, screenshots, push, live check.
