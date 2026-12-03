<script setup lang="ts">
import { ref } from 'vue'
import { NwProvider, NwSwitch } from '@nightwire/vue'
const telemetry = ref(true)
</script>

<template>
  <NwProvider>
    <div class="grid gap-2">
      <NwSwitch v-model="telemetry" label="Live telemetry" />
      <NwSwitch label="Maintenance lock" intent="warning" disabled />
      <p class="m-0 text-sm text-fg-muted">
        Telemetry is {{ telemetry ? 'streaming' : 'paused' }}.
      </p>
    </div>
  </NwProvider>
</template>
