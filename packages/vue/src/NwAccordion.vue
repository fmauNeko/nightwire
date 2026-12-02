<script setup lang="ts">
import { ChevronDown } from '@lucide/vue'
import {
  AccordionRoot,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionContent,
} from 'reka-ui'
import { interactive } from './theme.js'
import type { NwOption } from './options.js'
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
    class="divide-y divide-line border-y border-line"
    @update:model-value="choose"
  >
    <AccordionItem
      v-for="item in items"
      :key="item.value"
      :value="item.value"
      :disabled="item.disabled"
    >
      <AccordionHeader class="font-semibold">
        <AccordionTrigger
          :class="[
            'group flex min-h-10 w-full items-center justify-between gap-2 rounded-sm px-2 text-start hover:bg-panel-hover',
            interactive,
          ]"
        >
          {{ item.label }}
          <ChevronDown
            aria-hidden="true"
            class="size-4 shrink-0 group-data-[state=open]:rotate-180 motion-safe:transition-transform"
          />
        </AccordionTrigger>
      </AccordionHeader>
      <AccordionContent class="px-2 pt-1 pb-3 text-fg-muted"
        ><slot :name="item.value" :item="item"
      /></AccordionContent>
    </AccordionItem>
  </AccordionRoot>
</template>
