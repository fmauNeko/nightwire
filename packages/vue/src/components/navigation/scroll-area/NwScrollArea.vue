<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ScrollAreaRoot,
  useForwardProps,
  useForwardExpose,
  type ScrollAreaRootProps,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { scrollArea } from '../../../theme/scroll-area.js'
export interface NwScrollAreaProps extends ScrollAreaRootProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwScrollAreaProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ScrollAreaRoot :ref="forwardRef" v-bind="forwarded" :class="cn(scrollArea().root(), props.class)"
    ><slot
  /></ScrollAreaRoot>
</template>
