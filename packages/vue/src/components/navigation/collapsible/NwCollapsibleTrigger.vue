<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  CollapsibleTrigger,
  useForwardProps,
  useForwardExpose,
  type CollapsibleTriggerProps,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { collapsible } from '../../../theme/collapsible.js'
export interface NwCollapsibleTriggerProps extends CollapsibleTriggerProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwCollapsibleTriggerProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <CollapsibleTrigger
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(collapsible().trigger(), props.class)"
    ><slot
  /></CollapsibleTrigger>
</template>
