<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  DropdownMenuItemIndicator,
  DropdownMenuRadioItem,
  useForwardPropsEmits,
  type DropdownMenuRadioItemEmits,
  type DropdownMenuRadioItemProps,
} from 'reka-ui'
import { menu } from '../../../theme/menu.js'
import { cn } from '../../../utils/index.js'

/** Option of a NwDropdownMenuRadioGroup; the selected one shows a glowing diamond in the inset gutter. */
export interface NwDropdownMenuRadioItemProps extends DropdownMenuRadioItemProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<NwDropdownMenuRadioItemProps>()
const emits = defineEmits<DropdownMenuRadioItemEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = menu({ inset: true })
</script>

<template>
  <DropdownMenuRadioItem v-slot="slotProps" v-bind="forwarded" :class="cn(ui.item(), props.class)">
    <span :class="ui.indicator()">
      <DropdownMenuItemIndicator>
        <span :class="ui.radioDot()" />
      </DropdownMenuItemIndicator>
    </span>
    <slot v-bind="slotProps" />
  </DropdownMenuRadioItem>
</template>
