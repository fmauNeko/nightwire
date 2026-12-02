<script setup lang="ts">
import { group } from '../../../theme/button-group.js'

defineProps<{ readonly orientation?: 'horizontal' | 'vertical'; readonly label: string }>()
</script>
<template>
  <div role="group" :aria-label="label" :class="group({ orientation })"><slot /></div>
</template>
