<script setup lang="ts">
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
import { useThemeAttrs } from './context.js'
import { entry, interactive, option, panel } from './theme.js'
import type { NwSize } from './theme.js'
import type { NwOption } from './options.js'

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
    <ComboboxAnchor class="relative">
      <ComboboxInput
        v-bind="$attrs"
        :placeholder="placeholder"
        :display-value="display"
        :class="[entry({ size }), 'cursor-text pe-10 caret-primary']"
      />
      <ComboboxTrigger
        :aria-label="triggerLabel"
        :title="triggerLabel"
        :class="[
          'absolute inset-y-0 end-1 my-auto grid size-8 place-items-center rounded-sm',
          interactive,
        ]"
      >
        <ChevronDown aria-hidden="true" class="size-4" />
      </ComboboxTrigger>
    </ComboboxAnchor>
    <ComboboxPortal>
      <ComboboxContent
        v-bind="theme"
        position="popper"
        :side-offset="4"
        :class="[panel, 'min-w-(--reka-combobox-trigger-width)']"
      >
        <ComboboxViewport class="max-h-64 overflow-auto">
          <ComboboxEmpty class="px-2 py-1 text-sm text-fg-muted">{{ emptyText }}</ComboboxEmpty>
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
              ><Check aria-hidden="true" class="size-4"
            /></ComboboxItemIndicator>
          </ComboboxItem>
        </ComboboxViewport>
      </ComboboxContent>
    </ComboboxPortal>
  </ComboboxRoot>
</template>
