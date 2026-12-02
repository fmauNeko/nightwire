<script setup lang="ts">
import { selectSlots } from '../../../theme/select.js'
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
import { useThemeAttrs } from '../../../foundations/context.js'
import { entry, option, panel } from '../../../theme/shared.js'
import type { NwSize } from '../../../types.js'
import type { NwOption } from '../../../types.js'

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
    <SelectTrigger v-bind="$attrs" :class="[entry({ size }), selectSlots.trigger]">
      <SelectValue :placeholder="placeholder" :class="selectSlots.value" />
      <ChevronDown aria-hidden="true" :class="selectSlots.triggerIcon" />
    </SelectTrigger>
    <SelectPortal>
      <SelectContent
        v-bind="theme"
        position="popper"
        :side-offset="4"
        :class="[panel, selectSlots.panel]"
      >
        <SelectViewport :class="selectSlots.viewport">
          <SelectItem
            v-for="item in options"
            :key="item.value"
            :value="item.value"
            :disabled="item.disabled"
            :class="option"
          >
            <SelectItemText>{{ item.label }}</SelectItemText>
            <SelectItemIndicator
              ><Check aria-hidden="true" :class="selectSlots.check"
            /></SelectItemIndicator>
          </SelectItem>
        </SelectViewport>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
</template>
