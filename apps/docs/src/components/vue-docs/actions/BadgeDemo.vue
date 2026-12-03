<script setup lang="ts">
import { computed, ref } from 'vue'
import { NwBadge, NwButton, NwProvider } from '@nightwire/vue'
import type { NwIntent } from '@nightwire/vue'

const states = [
  { label: 'Online', intent: 'success' },
  { label: 'Degraded', intent: 'warning' },
  { label: 'Offline', intent: 'danger' },
] as const satisfies readonly { label: string; intent: NwIntent }[]
const index = ref(0)
const state = computed(() => states[index.value % states.length] ?? states[0])
</script>

<template>
  <NwProvider>
    <div class="flex flex-wrap items-center gap-3">
      <NwBadge :intent="state.intent" dot data-demo-result>{{ state.label }}</NwBadge>
      <NwButton size="sm" variant="outline" intent="neutral" @click="index++">Next state</NwButton>
      <NwBadge intent="primary" variant="solid">v2.4</NwBadge>
      <NwBadge intent="secondary" variant="outline" size="md">Beta</NwBadge>
      <NwBadge accent="volt" cut>Volt</NwBadge>
      <NwBadge accent="ice" glow="sm">Ice</NwBadge>
    </div>
  </NwProvider>
</template>
