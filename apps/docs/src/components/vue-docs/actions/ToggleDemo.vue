<script setup lang="ts">
import { BellOff } from '@lucide/vue'
import { ref } from 'vue'
import { NwProvider, NwToggle, NwToggleGroup, NwToggleGroupItem } from '@nightwire/vue'
const muted = ref(false)
const view = ref('graph')
</script>

<template>
  <NwProvider>
    <div class="flex flex-wrap items-center gap-4">
      <NwToggle v-model="muted" variant="outline"
        ><BellOff aria-hidden="true" /> Mute alerts</NwToggle
      >
      <NwToggleGroup v-model="view" type="single" variant="outline" aria-label="Topology view">
        <NwToggleGroupItem value="graph">Graph</NwToggleGroupItem>
        <NwToggleGroupItem value="list">List</NwToggleGroupItem>
        <NwToggleGroupItem value="map">Map</NwToggleGroupItem>
      </NwToggleGroup>
      <span class="text-sm text-fg-muted" aria-live="polite" data-demo-result
        >{{ muted ? 'Alerts muted' : 'Alerts on' }} · {{ view || 'no' }} view</span
      >
    </div>
  </NwProvider>
</template>
