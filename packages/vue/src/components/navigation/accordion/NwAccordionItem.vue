<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { AccordionItem, useForwardProps, useForwardExpose, type AccordionItemProps } from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { accordion } from '../../../theme/accordion.js'
export interface NwAccordionItemProps extends AccordionItemProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwAccordionItemProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AccordionItem
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn(accordion().item(), props.class)"
    ><slot v-bind="slotProps"
  /></AccordionItem>
</template>
