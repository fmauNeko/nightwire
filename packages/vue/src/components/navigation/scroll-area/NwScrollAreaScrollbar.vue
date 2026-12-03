<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ScrollAreaScrollbar,
  useForwardProps,
  useForwardExpose,
  type ScrollAreaScrollbarProps,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { scrollArea } from '../../../theme/scroll-area.js'
export interface NwScrollAreaScrollbarProps extends ScrollAreaScrollbarProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwScrollAreaScrollbarProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ScrollAreaScrollbar
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(scrollArea().scrollbar(), props.class)"
    ><slot
  /></ScrollAreaScrollbar>
</template>
