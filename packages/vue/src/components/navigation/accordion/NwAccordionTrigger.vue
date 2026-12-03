<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  AccordionTrigger,
  useForwardProps,
  useForwardExpose,
  type AccordionTriggerProps,
} from 'reka-ui'
import { Plus } from '@lucide/vue'
import { cn } from '../../../utils/index.js'
import { accordion } from '../../../theme/accordion.js'
export interface NwAccordionTriggerProps extends AccordionTriggerProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwAccordionTriggerProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AccordionTrigger
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(accordion().trigger(), props.class)"
    ><slot /><Plus v-if="!asChild" aria-hidden="true" :class="accordion().icon()"
  /></AccordionTrigger>
</template>
