<script setup lang="ts">
import { Check, ChevronDown } from '@lucide/vue'
import {
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectPortal,
  SelectContent,
  SelectViewport,
  SelectItem,
  SelectItemText,
  SelectItemIndicator,
} from 'reka-ui'
import { useThemeAttrs } from './context.js'
import { entry, option, panel } from './theme.js'
import type { NwSize } from './theme.js'
import type { NwOption } from './options.js'

defineOptions({ inheritAttrs: false })
withDefaults(
  defineProps<{
    readonly options: readonly NwOption[]
    readonly size?: NwSize
    readonly name?: string
    readonly required?: boolean
    readonly disabled?: boolean
    readonly placeholder?: string
  }>(),
  { placeholder: 'Choose an option' },
)
const model = defineModel<string>()
const theme = useThemeAttrs()
function choose(value: string | string[] | undefined) {
  if (!Array.isArray(value)) model.value = value
}
</script>
<template>
  <SelectRoot
    :model-value="model"
    :name="name"
    :required="required"
    :disabled="disabled"
    @update:model-value="choose"
  >
    <SelectTrigger
      v-bind="$attrs"
      :class="[
        entry({ size }),
        'inline-flex items-center justify-between text-start data-placeholder:text-fg-muted',
      ]"
    >
      <SelectValue :placeholder="placeholder" class="min-w-0 truncate" />
      <ChevronDown aria-hidden="true" class="size-4 shrink-0" />
    </SelectTrigger>
    <SelectPortal>
      <SelectContent
        v-bind="theme"
        position="popper"
        :side-offset="4"
        :class="[panel, 'min-w-(--reka-select-trigger-width)']"
      >
        <SelectViewport class="max-h-64 overflow-auto">
          <SelectItem
            v-for="item in options"
            :key="item.value"
            :value="item.value"
            :disabled="item.disabled"
            :class="option"
          >
            <SelectItemText>{{ item.label }}</SelectItemText>
            <SelectItemIndicator><Check aria-hidden="true" class="size-4" /></SelectItemIndicator>
          </SelectItem>
        </SelectViewport>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
</template>
