<script setup lang="ts">
import { ref } from 'vue'
import { NwColorPicker, NwProvider } from '@nightwire/vue'

const signal = ref('#848fff')
</script>

<template>
  <NwProvider>
    <div class="flex flex-wrap items-center gap-4">
      <NwColorPicker v-model="signal" label="Signal color" />
      <output class="font-mono text-sm text-fg-muted">{{ signal }}</output>
    </div>
  </NwProvider>
</template>
