<script setup lang="ts">
/*
 * Island: the foundation's NwFlavorSelect inside NwProvider, driven by useFlavor(). On these pages
 * window.nightwire (the Starlight plugin's runtime) owns <html>; useFlavor delegates to it and
 * mirrors its `nightwire:flavor` events, so this island and the header select always agree.
 */
import { NwFlavorSelect, NwProvider, useFlavor } from '@nightwire/vue'
import type { FlavorName } from '@nightwire/palette'

const props = withDefaults(
  defineProps<{
    readonly status?: boolean
    readonly label?: string
  }>(),
  { status: true, label: 'Flavor' },
)

const { flavor, resolvedFlavor, isDark, setFlavor } = useFlavor()

function choose(next: FlavorName | undefined): void {
  if (next !== undefined) setFlavor(next)
}
</script>

<template>
  <NwProvider>
    <div class="flex flex-wrap items-end gap-x-5 gap-y-3">
      <NwFlavorSelect
        :model-value="resolvedFlavor"
        :label="props.label"
        @update:model-value="choose"
      />
      <p
        v-if="props.status"
        class="m-0 font-mono text-xs text-fg-muted"
        aria-live="polite"
        data-flavor-status
      >
        <span class="text-fg-subtle">preference</span> {{ flavor }}
        <span class="text-fg-subtle">· resolved</span> {{ resolvedFlavor }}
        <span class="text-fg-subtle">· theme</span> {{ isDark ? 'dark' : 'light' }}
      </p>
    </div>
  </NwProvider>
</template>
