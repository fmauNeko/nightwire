<script setup lang="ts">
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
import { entry, interactive } from './theme.js'
import type { NwSize } from './theme.js'
import type { NwOption } from './options.js'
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
    class="grid gap-1"
    @update:model-value="choose"
  >
    <Label :for="props.id ?? fallbackId" class="text-sm font-semibold">{{ label }}</Label>
    <div class="flex items-center gap-2">
      <ColorSwatch
        :color="model ?? '#000000'"
        aria-hidden="true"
        class="size-8 shrink-0 rounded-sm border border-line-strong bg-(color:--reka-color-swatch-color)"
      />
      <ColorFieldInput
        v-bind="$attrs"
        :id="props.id ?? fallbackId"
        :class="[entry({ size }), 'cursor-text caret-primary font-mono']"
      />
    </div>
    <ColorSwatchPickerRoot
      v-if="swatches?.length"
      :model-value="model"
      :disabled="disabled"
      :aria-label="swatchLabel ?? `${label} presets`"
      class="mt-1 flex flex-wrap gap-2"
      @update:model-value="choose"
    >
      <ColorSwatchPickerItem
        v-for="swatch in swatches"
        :key="swatch.value"
        :value="swatch.value"
        :disabled="swatch.disabled"
        :aria-label="swatch.label"
        :title="swatch.label"
        :class="[
          'relative grid size-8 place-items-center rounded-sm border border-line-strong bg-(color:--reka-color-swatch-picker-item-color)',
          interactive,
        ]"
      >
        <ColorSwatchPickerItemIndicator class="rounded-xs bg-canvas text-fg">
          <Check aria-hidden="true" class="size-4" />
        </ColorSwatchPickerItemIndicator>
      </ColorSwatchPickerItem>
    </ColorSwatchPickerRoot>
  </ColorFieldRoot>
</template>
