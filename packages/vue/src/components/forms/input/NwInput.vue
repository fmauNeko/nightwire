<script setup lang="ts">
import { inputSlots } from '../../../theme/input.js'
import { entry } from '../../../theme/shared.js'
import type { NwSize } from '../../../types.js'
defineProps<{ readonly size?: NwSize }>()
const model = defineModel<string>()
</script>
<template>
  <input v-model="model" :class="[entry({ size }), inputSlots.control]" />
</template>
