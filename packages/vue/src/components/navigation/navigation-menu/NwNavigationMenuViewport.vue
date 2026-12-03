<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  NavigationMenuViewport,
  useForwardProps,
  useForwardExpose,
  type NavigationMenuViewportProps,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { navigationMenu } from '../../../theme/navigation-menu.js'
export interface NwNavigationMenuViewportProps extends NavigationMenuViewportProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwNavigationMenuViewportProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <NavigationMenuViewport
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(navigationMenu().viewport(), props.class)"
    ><slot
  /></NavigationMenuViewport>
</template>
