<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { DrawerHandle, useForwardProps, type DrawerHandleProps } from 'reka-ui'
import { drawer } from '../../../theme/drawer.js'
import { cn } from '../../../utils/index.js'

/** Decorative grab bar (aria-hidden); NwDrawerContent renders one unless `show-handle` is false. */
export interface NwDrawerHandleProps extends DrawerHandleProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<NwDrawerHandleProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <DrawerHandle v-bind="forwarded" :class="cn(drawer().handle(), props.class)">
    <slot />
  </DrawerHandle>
</template>
