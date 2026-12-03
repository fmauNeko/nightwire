<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  SplitterResizeHandle,
  useForwardPropsEmits,
  useForwardExpose,
  type SplitterResizeHandleProps,
  type SplitterResizeHandleEmits,
} from 'reka-ui'
import { GripVertical } from '@lucide/vue'
import { cn } from '../../../utils/index.js'
import { splitter } from '../../../theme/splitter.js'
export interface NwSplitterResizeHandleProps extends SplitterResizeHandleProps {
  class?: HTMLAttributes['class']
  label?: string
}
const props = withDefaults(defineProps<NwSplitterResizeHandleProps>(), { label: 'Resize panels' })
const emits = defineEmits<SplitterResizeHandleEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'label'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <SplitterResizeHandle
    :ref="forwardRef"
    v-bind="forwarded"
    :aria-label="label"
    :class="cn(splitter().handle(), props.class)"
    ><slot
      ><span :class="splitter().grip()"
        ><GripVertical aria-hidden="true" :class="splitter().gripIcon()" /></span></slot
  ></SplitterResizeHandle>
</template>
