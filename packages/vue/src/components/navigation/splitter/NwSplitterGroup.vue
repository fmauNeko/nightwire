<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  SplitterGroup,
  useForwardPropsEmits,
  useForwardExpose,
  type SplitterGroupProps,
  type SplitterGroupEmits,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { splitter } from '../../../theme/splitter.js'
export interface NwSplitterGroupProps extends SplitterGroupProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwSplitterGroupProps>()
const emits = defineEmits<SplitterGroupEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <SplitterGroup
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn(splitter().group(), props.class)"
    ><slot v-bind="slotProps"
  /></SplitterGroup>
</template>
