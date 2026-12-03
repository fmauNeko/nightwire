<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  NavigationMenuIndicator,
  useForwardProps,
  useForwardExpose,
  type NavigationMenuIndicatorProps,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { navigationMenu } from '../../../theme/navigation-menu.js'
export interface NwNavigationMenuIndicatorProps extends NavigationMenuIndicatorProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwNavigationMenuIndicatorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <NavigationMenuIndicator
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(navigationMenu().indicator(), props.class)"
    ><slot><span :class="navigationMenu().bar()" /></slot
  ></NavigationMenuIndicator>
</template>
