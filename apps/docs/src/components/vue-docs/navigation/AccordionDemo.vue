<script setup lang="ts">
import {
  NwAccordion,
  NwAccordionContent,
  NwAccordionItem,
  NwAccordionTrigger,
  NwProvider,
} from '@nightwire/vue'
</script>

<template>
  <NwProvider>
    <NwAccordion type="single" default-value="health" collapsible class="w-full max-w-lg">
      <NwAccordionItem value="health">
        <NwAccordionTrigger>Health checks</NwAccordionTrigger>
        <NwAccordionContent>Every relay answers a TCP probe every 10 seconds.</NwAccordionContent>
      </NwAccordionItem>
      <NwAccordionItem value="failover">
        <NwAccordionTrigger>Failover policy</NwAccordionTrigger>
        <NwAccordionContent
          >Three missed probes move traffic to the nearest healthy relay.</NwAccordionContent
        >
      </NwAccordionItem>
      <NwAccordionItem value="keys" disabled>
        <NwAccordionTrigger>Key escrow</NwAccordionTrigger>
        <NwAccordionContent>Requires the security role.</NwAccordionContent>
      </NwAccordionItem>
    </NwAccordion>
  </NwProvider>
</template>
