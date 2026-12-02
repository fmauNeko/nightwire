<script setup lang="ts">
import { dropdownMenuSlots } from '../../../theme/dropdown-menu.js'
import { ChevronDown } from '@lucide/vue'
import {
  DropdownMenuRoot,
  DropdownMenuTrigger,
  DropdownMenuPortal,
  DropdownMenuContent,
  DropdownMenuItem,
} from 'reka-ui'
import { useThemeAttrs } from '../../../foundations/context.js'
import { buttonStyle } from '../../../theme/button.js'
import { option, panel } from '../../../theme/shared.js'
import type { NwOption } from '../../../types.js'

defineProps<{
  readonly label: string
  readonly items: readonly NwOption[]
  readonly disabled?: boolean
}>()
defineEmits<{ select: [value: string] }>()
const theme = useThemeAttrs()
</script>
<template>
  <DropdownMenuRoot>
    <DropdownMenuTrigger
      :class="buttonStyle({ variant: 'outline', intent: 'neutral' })"
      :disabled="disabled"
    >
      <slot name="trigger"
        >{{ label }} <ChevronDown aria-hidden="true" :class="dropdownMenuSlots.triggerIcon"
      /></slot>
    </DropdownMenuTrigger>
    <DropdownMenuPortal>
      <DropdownMenuContent
        v-bind="theme"
        :side-offset="4"
        align="start"
        :class="[panel, dropdownMenuSlots.panel]"
      >
        <DropdownMenuItem
          v-for="item in items"
          :key="item.value"
          :text-value="item.label"
          :disabled="item.disabled"
          :class="option"
          @select="$emit('select', item.value)"
          >{{ item.label }}</DropdownMenuItem
        >
      </DropdownMenuContent>
    </DropdownMenuPortal>
  </DropdownMenuRoot>
</template>
