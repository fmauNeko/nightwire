<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  MenubarItemIndicator,
  MenubarRadioItem,
  useForwardPropsEmits,
  type MenubarRadioItemEmits,
  type MenubarRadioItemProps,
} from 'reka-ui'
import { menu } from '../../../theme/menu.js'
import { cn } from '../../../utils/index.js'

/** Option of a NwMenubarRadioGroup; the selected one shows a glowing diamond in the inset gutter. */
export interface NwMenubarRadioItemProps extends MenubarRadioItemProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<NwMenubarRadioItemProps>()
const emits = defineEmits<MenubarRadioItemEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = menu({ inset: true })
</script>

<template>
  <MenubarRadioItem v-slot="slotProps" v-bind="forwarded" :class="cn(ui.item(), props.class)">
    <span :class="ui.indicator()">
      <MenubarItemIndicator>
        <span :class="ui.radioDot()" />
      </MenubarItemIndicator>
    </span>
    <slot v-bind="slotProps" />
  </MenubarRadioItem>
</template>
