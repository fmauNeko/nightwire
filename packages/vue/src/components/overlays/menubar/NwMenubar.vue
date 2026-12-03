<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  MenubarRoot,
  useForwardPropsEmits,
  type MenubarRootEmits,
  type MenubarRootProps,
} from 'reka-ui'
import { menubar } from '../../../theme/menubar.js'
import { cn } from '../../../utils/index.js'

/** Horizontal menu bar; `v-model` holds the value of the open NwMenubarMenu. */
export interface NwMenubarProps extends MenubarRootProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<NwMenubarProps>()
const emits = defineEmits<MenubarRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
</script>

<template>
  <MenubarRoot v-slot="slotProps" v-bind="forwarded" :class="cn(menubar().root(), props.class)">
    <slot v-bind="slotProps" />
  </MenubarRoot>
</template>
