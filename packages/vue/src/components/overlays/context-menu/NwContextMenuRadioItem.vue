<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ContextMenuItemIndicator,
  ContextMenuRadioItem,
  useForwardPropsEmits,
  type ContextMenuRadioItemEmits,
  type ContextMenuRadioItemProps,
} from 'reka-ui'
import { menu } from '../../../theme/menu.js'
import { cn } from '../../../utils/index.js'

/** Option of a NwContextMenuRadioGroup; the selected one shows a glowing diamond in the inset gutter. */
export interface NwContextMenuRadioItemProps extends ContextMenuRadioItemProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<NwContextMenuRadioItemProps>()
const emits = defineEmits<ContextMenuRadioItemEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = menu({ inset: true })
</script>

<template>
  <ContextMenuRadioItem v-slot="slotProps" v-bind="forwarded" :class="cn(ui.item(), props.class)">
    <span :class="ui.indicator()">
      <ContextMenuItemIndicator>
        <span :class="ui.radioDot()" />
      </ContextMenuItemIndicator>
    </span>
    <slot v-bind="slotProps" />
  </ContextMenuRadioItem>
</template>
