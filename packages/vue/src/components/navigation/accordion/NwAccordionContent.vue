<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  AccordionContent,
  useForwardProps,
  useForwardExpose,
  type AccordionContentProps,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { accordion } from '../../../theme/accordion.js'
export interface NwAccordionContentProps extends AccordionContentProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwAccordionContentProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AccordionContent
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(accordion().content(), props.class)"
    ><slot v-if="asChild" />
    <div v-else :class="accordion().body()"><slot /></div
  ></AccordionContent>
</template>
