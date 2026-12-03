<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { DrawerTitle, useForwardProps, type DrawerTitleProps } from 'reka-ui'
import { drawer } from '../../../theme/drawer.js'
import { cn } from '../../../utils/index.js'

export interface NwDrawerTitleProps extends DrawerTitleProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<NwDrawerTitleProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <DrawerTitle v-bind="forwarded" :class="cn(drawer().title(), props.class)">
    <slot />
  </DrawerTitle>
</template>
