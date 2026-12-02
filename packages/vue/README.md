# @nightwire/vue

Nightwire components for Vue 3.5. Interactive widgets use Reka UI; their appearance
comes from the Nightwire theme for Tailwind CSS v4.

## Setup

```sh
pnpm add @nightwire/vue @nightwire/tailwind
```

In the stylesheet processed by your Tailwind CSS v4 integration:

```css
@import 'tailwindcss';
@import '@nightwire/tailwind';
@import '@nightwire/vue/tailwind.css';
```

The last import lets Tailwind find the component classes in the installed
package. You do not need to import the Nightwire plain CSS component classes.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { NwButton, NwField, NwFlavorSelect, NwInput, NwProvider, NwToaster } from '@nightwire/vue'
import type { FlavorName } from '@nightwire/vue'

const flavor = ref<FlavorName>('nocturne')
const endpoint = ref('')
</script>

<template>
  <NwProvider v-model:flavor="flavor" accent="indigo">
    <NwFlavorSelect v-model="flavor" />
    <NwField v-slot="{ control }" label="Endpoint" hint="Use the host name only.">
      <NwInput v-bind="control" v-model="endpoint" />
    </NwField>
    <NwButton intent="primary" variant="solid" size="md" cut>Save endpoint</NwButton>
    <NwToaster />
  </NwProvider>
</template>
```

- `NwProvider` is a scoped theme, direction, locale, tooltip, and toast provider.
  Bind `flavor` and `accent` to app state to change them. Values not supplied
  inherit from the nearest provider, or from the document CSS. Overlays read the
  nearest provider even when their content teleports out of the subtree.
- Selection and navigation controls take arrays of `{ value, label, disabled? }`.
  Text fields use `v-model`, tabs and disclosure content use slots keyed by
  option value, and openable dialogs use `v-model:open`. Use `NwField`'s `control`
  slot binding to wire the label, hint, and error to the actual input.
- Inside a provider, `useToast().add({ title, description?, intent?, duration? })`
  queues a toast and returns its dismissal ID. Render one `NwToaster` per provider.
- `NwDatePicker` accepts a `DateValue` from `@internationalized/date`,
  including a date-only value created with `parseDate('2026-12-02')`.
- `NwDataTable` accepts typed rows, a stable row key, and columns with a `cell`
  accessor. Mark a column `sortable` and optionally provide its `compare` function.
- `NwCommandPalette` emits `select` with the command value. Bind `v-model:open`
  if the application has its own global shortcut.
- Themes expose `abyss`, `nocturne`, `twilight`, and `lumen`. The intent,
  variant, size, cut, wire, and glow props are available on components where
  those treatments apply. `NwIconButton` needs a human-readable `label`.

## Development

```sh
pnpm --filter @nightwire/vue dev
pnpm --filter @nightwire/vue build
pnpm --filter @nightwire/vue typecheck
pnpm --filter @nightwire/vue test
pnpm --filter @nightwire/vue build:showcase
```
