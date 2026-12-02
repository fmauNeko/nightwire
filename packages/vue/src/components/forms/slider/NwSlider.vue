<script setup lang="ts">
import { sliderSlots } from '../../../theme/slider.js'
import { SliderRoot, SliderTrack, SliderRange, SliderThumb } from 'reka-ui'
import { interactive } from '../../../theme/shared.js'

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
    :class="sliderSlots.root"
    @update:model-value="change"
  >
    <SliderTrack :class="sliderSlots.track">
      <SliderRange :class="sliderSlots.range" />
    </SliderTrack>
    <SliderThumb
      v-for="(_, index) in model ?? [props.min]"
      :key="index"
      :aria-label="
        thumbLabels?.[index] ?? (model && model.length > 1 ? `${label} ${index + 1}` : label)
      "
      :class="[sliderSlots.thumb, interactive]"
    />
  </SliderRoot>
</template>
