<script setup lang="ts">
import { accordionSlots } from '../../../theme/accordion.js'
import { ChevronDown } from '@lucide/vue'
import {
  AccordionRoot,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionContent,
} from 'reka-ui'
import { interactive } from '../../../theme/shared.js'
import type { NwOption } from '../../../types.js'
defineProps<{ readonly items: readonly NwOption[]; readonly disabled?: boolean }>()
const model = defineModel<string>()
function choose(value: unknown) {
  model.value = typeof value === 'string' ? value : undefined
}
</script>
<template>
  <AccordionRoot
    type="single"
    collapsible
    :model-value="model"
    :disabled="disabled"
    :class="accordionSlots.root"
    @update:model-value="choose"
  >
    <AccordionItem
      v-for="item in items"
      :key="item.value"
      :value="item.value"
      :disabled="item.disabled"
    >
      <AccordionHeader :class="accordionSlots.heading">
        <AccordionTrigger :class="[accordionSlots.trigger, interactive]">
          {{ item.label }}
          <ChevronDown aria-hidden="true" :class="accordionSlots.icon" />
        </AccordionTrigger>
      </AccordionHeader>
      <AccordionContent :class="accordionSlots.content"
        ><slot :name="item.value" :item="item"
      /></AccordionContent>
    </AccordionItem>
  </AccordionRoot>
</template>
