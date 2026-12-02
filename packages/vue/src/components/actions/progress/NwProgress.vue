<script setup lang="ts">
import { progressSlots } from '../../../theme/progress.js'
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
    :class="progressSlots.track"
  >
    <ProgressIndicator
      :class="progressSlots.indicator"
      :style="{ '--_progress': `${((value ?? 0) / max) * 100}%` }"
    />
  </ProgressRoot>
</template>
