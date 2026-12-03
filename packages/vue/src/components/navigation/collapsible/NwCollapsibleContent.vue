<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  CollapsibleContent,
  useForwardPropsEmits,
  useForwardExpose,
  type CollapsibleContentProps,
  type CollapsibleContentEmits,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { collapsible } from '../../../theme/collapsible.js'
export interface NwCollapsibleContentProps extends CollapsibleContentProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwCollapsibleContentProps>()
const emits = defineEmits<CollapsibleContentEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <CollapsibleContent
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(collapsible().content(), props.class)"
    ><slot
  /></CollapsibleContent>
</template>
