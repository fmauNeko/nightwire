<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  SplitterPanel,
  useForwardPropsEmits,
  useForwardExpose,
  type SplitterPanelProps,
  type SplitterPanelEmits,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { splitter } from '../../../theme/splitter.js'
export interface NwSplitterPanelProps extends SplitterPanelProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwSplitterPanelProps>()
const emits = defineEmits<SplitterPanelEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <SplitterPanel
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn(splitter().panel(), props.class)"
    ><slot v-bind="slotProps"
  /></SplitterPanel>
</template>
