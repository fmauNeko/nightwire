<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  NavigationMenuSub,
  useForwardPropsEmits,
  useForwardExpose,
  type NavigationMenuSubProps,
  type NavigationMenuSubEmits,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { navigationMenu } from '../../../theme/navigation-menu.js'
export interface NwNavigationMenuSubProps extends NavigationMenuSubProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwNavigationMenuSubProps>()
const emits = defineEmits<NavigationMenuSubEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <NavigationMenuSub
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn(navigationMenu().sub(), props.class)"
    ><slot v-bind="slotProps"
  /></NavigationMenuSub>
</template>
