<script setup lang="ts">
import { entry } from './theme.js'
import type { NwSize } from './theme.js'
defineProps<{ readonly size?: NwSize }>()
const model = defineModel<string>()
</script>
<template>
  <input v-model="model" :class="[entry({ size }), 'cursor-text caret-primary']" />
</template>
