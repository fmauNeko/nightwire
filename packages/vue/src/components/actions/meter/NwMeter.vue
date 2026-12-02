<script setup lang="ts">
import { meterSlots } from '../../../theme/meter.js'
withDefaults(
  defineProps<{
    readonly label: string
    readonly value: number
    readonly min?: number
    readonly max?: number
    readonly low?: number
    readonly high?: number
    readonly optimum?: number
  }>(),
  { min: 0, max: 100 },
)
</script>
<template>
  <meter
    :aria-label="label"
    :value="value"
    :min="min"
    :max="max"
    :low="low"
    :high="high"
    :optimum="optimum"
    :class="meterSlots.root"
  />
</template>
