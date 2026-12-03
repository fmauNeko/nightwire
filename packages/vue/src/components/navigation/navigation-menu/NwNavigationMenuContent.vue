<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  NavigationMenuContent,
  useForwardPropsEmits,
  useForwardExpose,
  type NavigationMenuContentProps,
  type NavigationMenuContentEmits,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { navigationMenu } from '../../../theme/navigation-menu.js'
export interface NwNavigationMenuContentProps extends NavigationMenuContentProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwNavigationMenuContentProps>()
const emits = defineEmits<NavigationMenuContentEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <NavigationMenuContent
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(navigationMenu().content(), props.class)"
    ><slot
  /></NavigationMenuContent>
</template>
