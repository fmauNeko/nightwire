<script setup lang="ts">
import { ref } from 'vue'
import { NwButton, NwProvider, NwSpinner } from '@nightwire/vue'
const syncing = ref(false)
</script>

<template>
  <NwProvider>
    <div class="flex flex-wrap items-center gap-4">
      <NwSpinner size="xs" label="Loading routes" />
      <NwSpinner size="sm" intent="secondary" label="Loading certificates" />
      <NwSpinner intent="primary" label="Loading relays" />
      <NwSpinner size="lg" intent="tertiary" label="Loading metrics" />
      <NwButton :loading="syncing" data-demo-result @click="syncing = true">Sync now</NwButton>
      <NwButton v-if="syncing" variant="ghost" intent="neutral" @click="syncing = false"
        >Cancel</NwButton
      >
    </div>
  </NwProvider>
</template>
