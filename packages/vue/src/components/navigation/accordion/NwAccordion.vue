<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  AccordionRoot,
  useForwardPropsEmits,
  useForwardExpose,
  type AccordionRootProps,
  type AccordionRootEmits,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { accordion, type AccordionVariant } from '../../../theme/accordion.js'
import type { NwOption } from '../../../types.js'
import NwAccordionItem from './NwAccordionItem.vue'
import NwAccordionTrigger from './NwAccordionTrigger.vue'
import NwAccordionContent from './NwAccordionContent.vue'
export interface NwAccordionProps extends AccordionRootProps {
  class?: HTMLAttributes['class']
  variant?: AccordionVariant
  /** Renders one item per option; each panel's content comes from the slot named after its value. */
  items?: readonly NwOption[]
}
const props = withDefaults(defineProps<NwAccordionProps>(), { variant: 'line' })
const emits = defineEmits<AccordionRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'variant', 'items'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AccordionRoot
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :data-variant="variant"
    :class="cn(accordion().root(), props.class)"
  >
    <template v-if="items">
      <NwAccordionItem
        v-for="item in items"
        :key="item.value"
        :value="item.value"
        :disabled="item.disabled"
      >
        <NwAccordionTrigger>{{ item.label }}</NwAccordionTrigger>
        <NwAccordionContent><slot :name="item.value" :item="item" /></NwAccordionContent>
      </NwAccordionItem>
    </template>
    <slot v-else v-bind="slotProps" />
  </AccordionRoot>
</template>
