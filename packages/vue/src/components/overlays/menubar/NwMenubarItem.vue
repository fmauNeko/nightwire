<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  MenubarItem,
  useForwardPropsEmits,
  type MenubarItemEmits,
  type MenubarItemProps,
} from 'reka-ui'
import { menu, type MenuVariants } from '../../../theme/menu.js'
import { cn } from '../../../utils/index.js'

export interface NwMenubarItemProps extends MenubarItemProps {
  class?: HTMLAttributes['class']
  /** `danger` paints destructive items in the danger ink. @default 'default' */
  intent?: MenuVariants['intent']
  /** Indent the label so it lines up with checkbox and radio items. @default false */
  inset?: boolean
}

const props = withDefaults(defineProps<NwMenubarItemProps>(), { inset: false })
const emits = defineEmits<MenubarItemEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'intent', 'inset'), emits)
const ui = computed(() => menu({ intent: props.intent, inset: props.inset }))
</script>

<template>
  <MenubarItem v-bind="forwarded" :class="cn(ui.item(), props.class)">
    <slot />
  </MenubarItem>
</template>
