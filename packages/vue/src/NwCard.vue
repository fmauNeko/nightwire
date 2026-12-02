<script setup lang="ts">
import { surfaceStyle } from './theme.js'
import type { NwAppearance } from './theme.js'
defineProps<NwAppearance & { readonly as?: 'div' | 'article' | 'section' }>()
</script>
<template>
  <component
    :is="as ?? 'div'"
    :class="['grid min-w-0 gap-3', surfaceStyle({ intent, variant, size, cut, wire, glow })]"
  >
    <header v-if="$slots.header"><slot name="header" /></header>
    <slot />
    <footer v-if="$slots.footer"><slot name="footer" /></footer>
  </component>
</template>
