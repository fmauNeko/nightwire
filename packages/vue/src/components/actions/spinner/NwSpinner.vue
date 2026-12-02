<script setup lang="ts">
import { spinner, spinnerSlots } from '../../../theme/spinner.js'
import { LoaderCircle } from '@lucide/vue'
import type { NwSize } from '../../../types.js'
defineProps<{ readonly label?: string; readonly size?: NwSize }>()
</script>
<template>
  <span
    :role="label ? 'status' : undefined"
    :aria-hidden="label ? undefined : true"
    :class="spinnerSlots.root"
  >
    <LoaderCircle aria-hidden="true" :class="spinner({ size })" />
    <span v-if="label" :class="spinnerSlots.label">{{ label }}</span>
  </span>
</template>
