<script setup lang="ts">
import { ref } from 'vue'
import { NwButton, NwMeter, NwProvider } from '@nightwire/vue'
const load = ref(35)
</script>

<template>
  <NwProvider>
    <div class="flex w-full max-w-sm flex-col gap-3">
      <div class="flex items-center justify-between text-sm">
        <span class="text-fg-muted">CPU load</span>
        <span class="font-mono text-fg">{{ load }}%</span>
      </div>
      <NwMeter label="CPU load" :value="load" :low="50" :high="80" :optimum="20" data-demo-result />
      <div class="flex gap-2">
        <NwButton
          size="sm"
          variant="outline"
          intent="neutral"
          @click="load = Math.min(100, load + 25)"
          >Add load</NwButton
        >
        <NwButton size="sm" variant="ghost" intent="neutral" @click="load = 35">Reset</NwButton>
      </div>
      <NwMeter label="Storage" :value="0.62" :max="1" />
    </div>
  </NwProvider>
</template>
