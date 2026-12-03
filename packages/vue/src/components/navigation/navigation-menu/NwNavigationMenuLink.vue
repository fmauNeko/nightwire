<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  NavigationMenuLink,
  useForwardPropsEmits,
  useForwardExpose,
  type NavigationMenuLinkProps,
  type NavigationMenuLinkEmits,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { navigationMenu } from '../../../theme/navigation-menu.js'
export interface NwNavigationMenuLinkProps extends NavigationMenuLinkProps {
  class?: HTMLAttributes['class']
  href?: string
}
const props = defineProps<NwNavigationMenuLinkProps>()
const emits = defineEmits<NavigationMenuLinkEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <NavigationMenuLink
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(navigationMenu().link(), props.class)"
    ><slot
  /></NavigationMenuLink>
</template>
