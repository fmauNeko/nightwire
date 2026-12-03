<script setup lang="ts">
import { ref } from 'vue'
import { NwButton, NwProgress, NwProvider } from '@nightwire/vue'
const value = ref(40)
</script>

<template>
  <NwProvider>
    <div class="flex w-full max-w-sm flex-col gap-4">
      <NwProgress :model-value="value" label="Rollout" glow data-demo-result />
      <div class="flex items-center gap-3">
        <NwButton size="sm" :disabled="value >= 100" @click="value = Math.min(100, value + 20)"
          >Advance</NwButton
        >
        <NwButton size="sm" variant="ghost" intent="neutral" @click="value = 0">Reset</NwButton>
        <span class="font-mono text-sm text-fg-muted">{{ value }}%</span>
      </div>
      <NwProgress :model-value="72" intent="success" size="sm" label="Disk used" />
      <NwProgress :model-value="null" intent="secondary" size="xs" label="Connecting" />
    </div>
  </NwProvider>
</template>
