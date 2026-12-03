<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ScrollAreaViewport,
  useForwardProps,
  useForwardExpose,
  type ScrollAreaViewportProps,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { scrollArea } from '../../../theme/scroll-area.js'
export interface NwScrollAreaViewportProps extends ScrollAreaViewportProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwScrollAreaViewportProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ScrollAreaViewport
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(scrollArea().viewport(), props.class)"
    ><slot
  /></ScrollAreaViewport>
</template>
