<script setup lang="ts">
import { ChevronDown } from '@lucide/vue'
import {
  DropdownMenuRoot,
  DropdownMenuTrigger,
  DropdownMenuPortal,
  DropdownMenuContent,
  DropdownMenuItem,
} from 'reka-ui'
import { useThemeAttrs } from './context.js'
import { buttonStyle, option, panel } from './theme.js'
import type { NwOption } from './options.js'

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
      <slot name="trigger">{{ label }} <ChevronDown aria-hidden="true" class="size-4" /></slot>
    </DropdownMenuTrigger>
    <DropdownMenuPortal>
      <DropdownMenuContent
        v-bind="theme"
        :side-offset="4"
        align="start"
        :class="[panel, 'min-w-36']"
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
