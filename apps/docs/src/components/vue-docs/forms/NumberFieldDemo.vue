<script setup lang="ts">
import { ref } from 'vue'
import { NwNumberField, NwProvider } from '@nightwire/vue'
const replicas = ref(3)
</script>

<template>
  <NwProvider>
    <div class="grid w-full max-w-xs gap-2">
      <NwNumberField v-model="replicas" label="Replicas" :min="1" :max="9" />
      <p class="m-0 text-sm text-fg-muted">{{ replicas }} of 9 replicas</p>
    </div>
  </NwProvider>
</template>
