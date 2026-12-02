<script setup lang="ts">
import { arrangement } from '../../../theme/layout.js'
defineProps<{ readonly layout?: 'container' | 'stack' | 'cluster' | 'grid' }>()
</script>
<template>
  <div :class="arrangement({ layout })"><slot /></div>
</template>
