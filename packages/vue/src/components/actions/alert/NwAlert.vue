<script setup lang="ts">
import { alertSlots } from '../../../theme/alert.js'
import { surfaceStyle } from '../../../theme/shared.js'
import type { NwAppearance } from '../../../types.js'
withDefaults(defineProps<NwAppearance & { readonly title?: string; readonly urgent?: boolean }>(), {
  intent: 'info',
})
</script>
<template>
  <div
    :role="urgent ? 'alert' : 'status'"
    :class="[alertSlots.layout, surfaceStyle({ intent, variant, size, cut, wire, glow })]"
  >
    <strong v-if="title || $slots.title"
      ><slot name="title">{{ title }}</slot></strong
    >
    <slot />
  </div>
</template>
