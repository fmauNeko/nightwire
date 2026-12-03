<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ScrollAreaThumb,
  useForwardProps,
  useForwardExpose,
  type ScrollAreaThumbProps,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { scrollArea } from '../../../theme/scroll-area.js'
export interface NwScrollAreaThumbProps extends ScrollAreaThumbProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwScrollAreaThumbProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ScrollAreaThumb
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(scrollArea().thumb(), props.class)"
    ><slot
  /></ScrollAreaThumb>
</template>
