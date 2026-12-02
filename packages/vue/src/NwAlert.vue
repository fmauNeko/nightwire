<script setup lang="ts">
import { surfaceStyle } from './theme.js'
import type { NwAppearance } from './theme.js'
withDefaults(defineProps<NwAppearance & { readonly title?: string; readonly urgent?: boolean }>(), {
  intent: 'info',
})
</script>
<template>
  <div
    :role="urgent ? 'alert' : 'status'"
    :class="['grid gap-1', surfaceStyle({ intent, variant, size, cut, wire, glow })]"
  >
    <strong v-if="title || $slots.title"
      ><slot name="title">{{ title }}</slot></strong
    >
    <slot />
  </div>
</template>
