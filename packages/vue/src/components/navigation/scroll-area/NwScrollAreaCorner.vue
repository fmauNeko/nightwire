<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ScrollAreaCorner,
  useForwardProps,
  useForwardExpose,
  type ScrollAreaCornerProps,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { scrollArea } from '../../../theme/scroll-area.js'
export interface NwScrollAreaCornerProps extends ScrollAreaCornerProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwScrollAreaCornerProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ScrollAreaCorner
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(scrollArea().corner(), props.class)"
    ><slot
  /></ScrollAreaCorner>
</template>
