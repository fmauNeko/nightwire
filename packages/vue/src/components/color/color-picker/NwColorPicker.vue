<script setup lang="ts">
import { colorPickerSlots } from '../../../theme/color-picker.js'
import { Check } from '@lucide/vue'
import {
  ColorFieldRoot,
  ColorFieldInput,
  ColorSwatch,
  ColorSwatchPickerRoot,
  ColorSwatchPickerItem,
  ColorSwatchPickerItemIndicator,
  Label,
} from 'reka-ui'
import { useId } from 'vue'
import { entry, interactive } from '../../../theme/shared.js'
import type { NwSize } from '../../../types.js'
import type { NwOption } from '../../../types.js'
defineOptions({ inheritAttrs: false })
const props = defineProps<{
  readonly id?: string
  readonly name?: string
  readonly label: string
  readonly size?: NwSize
  readonly disabled?: boolean
  readonly swatches?: readonly NwOption[]
  readonly swatchLabel?: string
}>()
const model = defineModel<string>()
const fallbackId = useId()
function choose(value: unknown) {
  if (typeof value === 'string' && value) model.value = value
}
</script>
<template>
  <ColorFieldRoot
    :model-value="model"
    :name="name"
    :disabled="disabled"
    disable-wheel-change
    :class="colorPickerSlots.root"
    @update:model-value="choose"
  >
    <Label :for="props.id ?? fallbackId" :class="colorPickerSlots.label">{{ label }}</Label>
    <div :class="colorPickerSlots.field">
      <ColorSwatch
        :color="model ?? '#000000'"
        aria-hidden="true"
        :class="colorPickerSlots.swatch"
      />
      <ColorFieldInput
        v-bind="$attrs"
        :id="props.id ?? fallbackId"
        :class="[entry({ size }), colorPickerSlots.input]"
      />
    </div>
    <ColorSwatchPickerRoot
      v-if="swatches?.length"
      :model-value="model"
      :disabled="disabled"
      :aria-label="swatchLabel ?? `${label} presets`"
      :class="colorPickerSlots.presets"
      @update:model-value="choose"
    >
      <ColorSwatchPickerItem
        v-for="swatch in swatches"
        :key="swatch.value"
        :value="swatch.value"
        :disabled="swatch.disabled"
        :aria-label="swatch.label"
        :title="swatch.label"
        :class="[colorPickerSlots.preset, interactive]"
      >
        <ColorSwatchPickerItemIndicator :class="colorPickerSlots.indicator">
          <Check aria-hidden="true" :class="colorPickerSlots.icon" />
        </ColorSwatchPickerItemIndicator>
      </ColorSwatchPickerItem>
    </ColorSwatchPickerRoot>
  </ColorFieldRoot>
</template>
