<script setup lang="ts">
import { ref } from 'vue'
import { NwProvider, NwRadioGroup, NwRadioGroupItem } from '@nightwire/vue'
const routing = ref('latency')
</script>

<template>
  <NwProvider>
    <div class="grid gap-3">
      <NwRadioGroup v-model="routing" label="Routing policy">
        <NwRadioGroupItem value="latency">Lowest latency</NwRadioGroupItem>
        <NwRadioGroupItem value="cost" intent="secondary">Lowest cost</NwRadioGroupItem>
        <NwRadioGroupItem value="pinned" disabled>Pinned route</NwRadioGroupItem>
      </NwRadioGroup>
      <p class="m-0 text-sm text-fg-muted">Policy: {{ routing }}</p>
    </div>
  </NwProvider>
</template>
