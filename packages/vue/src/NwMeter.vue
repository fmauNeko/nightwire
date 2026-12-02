<script setup lang="ts">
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
    class="block h-3 w-full accent-primary [&::-webkit-meter-bar]:rounded-full [&::-webkit-meter-bar]:border-line-strong [&::-webkit-meter-bar]:bg-canvas-sunken [&::-webkit-meter-even-less-good-value]:bg-danger [&::-webkit-meter-optimum-value]:bg-primary [&::-webkit-meter-suboptimum-value]:bg-warning"
  />
</template>
