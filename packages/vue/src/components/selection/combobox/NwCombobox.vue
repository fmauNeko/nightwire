<script setup lang="ts">
import { comboboxSlots } from '../../../theme/combobox.js'
import { Check, ChevronDown } from '@lucide/vue'
import {
  ComboboxRoot,
  ComboboxAnchor,
  ComboboxInput,
  ComboboxTrigger,
  ComboboxPortal,
  ComboboxContent,
  ComboboxViewport,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxEmpty,
} from 'reka-ui'
import { useThemeAttrs } from '../../../foundations/context.js'
import { entry, interactive, option, panel } from '../../../theme/shared.js'
import type { NwSize } from '../../../types.js'
import type { NwOption } from '../../../types.js'

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    readonly options: readonly NwOption[]
    readonly size?: NwSize
    readonly name?: string
    readonly required?: boolean
    readonly disabled?: boolean
    readonly placeholder?: string
    readonly emptyText?: string
    readonly triggerLabel?: string
  }>(),
  { placeholder: 'Search options', emptyText: 'No matching options', triggerLabel: 'Show options' },
)
const model = defineModel<string>()
const theme = useThemeAttrs()
function choose(value: string | string[] | undefined) {
  if (!Array.isArray(value)) model.value = value
}
function display(value: string) {
  return props.options.find((item) => item.value === value)?.label ?? ''
}
</script>
<template>
  <ComboboxRoot
    :model-value="model"
    :name="name"
    :required="required"
    :disabled="disabled"
    open-on-click
    reset-model-value-on-clear
    @update:model-value="choose"
  >
    <ComboboxAnchor :class="comboboxSlots.anchor">
      <ComboboxInput
        v-bind="$attrs"
        :placeholder="placeholder"
        :display-value="display"
        :class="[entry({ size }), comboboxSlots.input]"
      />
      <ComboboxTrigger
        :aria-label="triggerLabel"
        :title="triggerLabel"
        :class="[comboboxSlots.trigger, interactive]"
      >
        <ChevronDown aria-hidden="true" :class="comboboxSlots.triggerIcon" />
      </ComboboxTrigger>
    </ComboboxAnchor>
    <ComboboxPortal>
      <ComboboxContent
        v-bind="theme"
        position="popper"
        :side-offset="4"
        :class="[panel, comboboxSlots.panel]"
      >
        <ComboboxViewport :class="comboboxSlots.viewport">
          <ComboboxEmpty :class="comboboxSlots.empty">{{ emptyText }}</ComboboxEmpty>
          <ComboboxItem
            v-for="item in options"
            :key="item.value"
            :value="item.value"
            :text-value="item.label"
            :disabled="item.disabled"
            :class="option"
          >
            {{ item.label }}
            <ComboboxItemIndicator
              ><Check aria-hidden="true" :class="comboboxSlots.check"
            /></ComboboxItemIndicator>
          </ComboboxItem>
        </ComboboxViewport>
      </ComboboxContent>
    </ComboboxPortal>
  </ComboboxRoot>
</template>
