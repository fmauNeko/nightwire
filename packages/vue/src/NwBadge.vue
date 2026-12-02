<script setup lang="ts">
import { tagStyle } from './theme.js'
import type { NwAppearance } from './theme.js'
defineProps<NwAppearance>()
</script>
<template>
  <span :class="tagStyle({ intent, variant, size, cut, wire, glow })"><slot /></span>
</template>
