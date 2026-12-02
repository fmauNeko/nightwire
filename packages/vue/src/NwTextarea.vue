<script setup lang="ts">
import { entry } from './theme.js'
import type { NwSize } from './theme.js'
withDefaults(defineProps<{ readonly size?: NwSize; readonly rows?: number }>(), { rows: 3 })
const model = defineModel<string>()
</script>
<template>
  <textarea
    v-model="model"
    :rows="rows"
    :class="[entry({ size }), 'cursor-text resize-y py-2 caret-primary']"
  />
</template>
