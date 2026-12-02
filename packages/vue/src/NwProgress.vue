<script setup lang="ts">
import { ProgressIndicator, ProgressRoot } from 'reka-ui'
import { computed } from 'vue'
const props = withDefaults(
  defineProps<{ readonly label: string; readonly value?: number | null; readonly max?: number }>(),
  { max: 100, value: null },
)
const max = computed(() => (Number.isFinite(props.max) && props.max > 0 ? props.max : 100))
const value = computed(() =>
  props.value === null || !Number.isFinite(props.value)
    ? null
    : Math.max(0, Math.min(props.value, max.value)),
)
</script>
<template>
  <ProgressRoot
    :get-value-label="() => label"
    :model-value="value"
    :max="max"
    class="h-3 overflow-hidden rounded-full border border-line-strong bg-canvas-sunken"
  >
    <ProgressIndicator
      class="h-full w-(--_progress) rounded-full bg-primary data-[state=indeterminate]:w-1/3 motion-safe:data-[state=indeterminate]:animate-pulse"
      :style="{ '--_progress': `${((value ?? 0) / max) * 100}%` }"
    />
  </ProgressRoot>
</template>
