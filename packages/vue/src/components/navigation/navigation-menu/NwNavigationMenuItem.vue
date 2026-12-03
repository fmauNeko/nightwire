<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  NavigationMenuItem,
  useForwardProps,
  useForwardExpose,
  type NavigationMenuItemProps,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { navigationMenu } from '../../../theme/navigation-menu.js'
export interface NwNavigationMenuItemProps extends NavigationMenuItemProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwNavigationMenuItemProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <NavigationMenuItem
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(navigationMenu().item(), props.class)"
    ><slot
  /></NavigationMenuItem>
</template>
