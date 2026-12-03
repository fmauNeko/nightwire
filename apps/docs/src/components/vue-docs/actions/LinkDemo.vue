<script setup lang="ts">
import { ref } from 'vue'
import { NwButton, NwLink, NwProvider } from '@nightwire/vue'
const locked = ref(false)
</script>

<template>
  <NwProvider>
    <div class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
      <NwLink href="/vue/">Vue overview</NwLink>
      <NwLink href="/foundations/flavors/" variant="muted">Flavors</NwLink>
      <NwLink href="/tailwind/merging/" variant="subtle">Class merging</NwLink>
      <NwLink href="https://reka-ui.com" external>Reka UI</NwLink>
      <NwLink href="/vue/actions/" :disabled="locked" data-demo-result>Billing</NwLink>
      <NwButton
        size="xs"
        variant="outline"
        intent="neutral"
        :aria-pressed="locked"
        @click="locked = !locked"
        >{{ locked ? 'Enable billing link' : 'Disable billing link' }}</NwButton
      >
    </div>
  </NwProvider>
</template>
