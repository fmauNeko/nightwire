<script setup lang="ts">
import { ref } from 'vue'
import { NwButton, NwProvider, NwSeparator } from '@nightwire/vue'
const wire = ref(false)
</script>

<template>
  <NwProvider>
    <div class="flex w-full flex-col gap-4">
      <p class="m-0 text-sm text-fg-muted">Primary uplink</p>
      <NwSeparator :wire="wire" data-demo-result />
      <NwSeparator label="Fallback" :wire="wire" />
      <div class="flex h-6 items-center gap-3 text-sm text-fg-muted">
        <span>Status</span>
        <NwSeparator orientation="vertical" />
        <span>Logs</span>
        <NwSeparator orientation="vertical" />
        <span>Settings</span>
      </div>
      <NwButton
        size="sm"
        variant="outline"
        intent="neutral"
        class="self-start"
        :aria-pressed="wire"
        @click="wire = !wire"
        >Wire lines</NwButton
      >
    </div>
  </NwProvider>
</template>
