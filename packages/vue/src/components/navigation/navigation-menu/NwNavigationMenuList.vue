<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  NavigationMenuList,
  useForwardProps,
  useForwardExpose,
  type NavigationMenuListProps,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { navigationMenu } from '../../../theme/navigation-menu.js'
export interface NwNavigationMenuListProps extends NavigationMenuListProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwNavigationMenuListProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <NavigationMenuList
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(navigationMenu().list(), props.class)"
    ><slot
  /></NavigationMenuList>
</template>
