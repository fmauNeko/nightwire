<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  NavigationMenuTrigger,
  useForwardProps,
  useForwardExpose,
  type NavigationMenuTriggerProps,
} from 'reka-ui'
import { ChevronDown } from '@lucide/vue'
import { cn } from '../../../utils/index.js'
import { navigationMenu } from '../../../theme/navigation-menu.js'
export interface NwNavigationMenuTriggerProps extends NavigationMenuTriggerProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwNavigationMenuTriggerProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <NavigationMenuTrigger
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(navigationMenu().trigger(), props.class)"
    ><slot /><ChevronDown v-if="!asChild" aria-hidden="true" :class="navigationMenu().icon()"
  /></NavigationMenuTrigger>
</template>
