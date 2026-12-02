<script setup lang="ts">
import { textareaSlots } from '../../../theme/textarea.js'
import { entry } from '../../../theme/shared.js'
import type { NwSize } from '../../../types.js'
withDefaults(defineProps<{ readonly size?: NwSize; readonly rows?: number }>(), { rows: 3 })
const model = defineModel<string>()
</script>
<template>
  <textarea v-model="model" :rows="rows" :class="[entry({ size }), textareaSlots.control]" />
</template>
