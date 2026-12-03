<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  NavigationMenuRoot,
  useForwardPropsEmits,
  useForwardExpose,
  type NavigationMenuRootProps,
  type NavigationMenuRootEmits,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { navigationMenu } from '../../../theme/navigation-menu.js'
export interface NwNavigationMenuProps extends NavigationMenuRootProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwNavigationMenuProps>()
const emits = defineEmits<NavigationMenuRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <NavigationMenuRoot
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn(navigationMenu().root(), props.class)"
    ><slot v-bind="slotProps"
  /></NavigationMenuRoot>
</template>
