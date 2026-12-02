<script setup lang="ts">
import { SliderRoot, SliderTrack, SliderRange, SliderThumb } from 'reka-ui'
import { interactive } from './theme.js'

const props = withDefaults(
  defineProps<{
    readonly label: string
    readonly thumbLabels?: readonly string[]
    readonly min?: number
    readonly max?: number
    readonly step?: number
    readonly name?: string
    readonly disabled?: boolean
  }>(),
  { min: 0, max: 100, step: 1 },
)
const model = defineModel<number[]>()
function change(value: number[] | undefined) {
  if (value) model.value = value
}
</script>
<template>
  <SliderRoot
    :model-value="model ?? [props.min]"
    :min="min"
    :max="max"
    :step="step"
    :name="name"
    :disabled="disabled"
    class="relative flex h-8 w-full touch-none items-center select-none data-disabled:opacity-55"
    @update:model-value="change"
  >
    <SliderTrack class="relative h-2 grow rounded-full border border-line-strong bg-canvas-sunken">
      <SliderRange class="absolute h-full rounded-full bg-primary" />
    </SliderTrack>
    <SliderThumb
      v-for="(_, index) in model ?? [props.min]"
      :key="index"
      :aria-label="
        thumbLabels?.[index] ?? (model && model.length > 1 ? `${label} ${index + 1}` : label)
      "
      :class="['block size-6 rounded-full border border-line-strong bg-fg', interactive]"
    />
  </SliderRoot>
</template>
