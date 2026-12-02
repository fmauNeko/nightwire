<script setup lang="ts">
import { cardSlots } from '../../../theme/card.js'
import { surfaceStyle } from '../../../theme/shared.js'
import type { NwAppearance } from '../../../types.js'
defineProps<NwAppearance & { readonly as?: 'div' | 'article' | 'section' }>()
</script>
<template>
  <component
    :is="as ?? 'div'"
    :class="[cardSlots.layout, surfaceStyle({ intent, variant, size, cut, wire, glow })]"
  >
    <header v-if="$slots.header"><slot name="header" /></header>
    <slot />
    <footer v-if="$slots.footer"><slot name="footer" /></footer>
  </component>
</template>
