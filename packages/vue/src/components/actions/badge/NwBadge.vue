<script setup lang="ts">
import { badgeStyle } from '../../../theme/badge.js'
import type { NwAppearance } from '../../../types.js'
defineProps<NwAppearance>()
</script>
<template>
  <span :class="badgeStyle({ intent, variant, size, cut, wire, glow })"><slot /></span>
</template>
