<script setup lang="ts">
import { ref } from 'vue'
import { NwProvider, NwRating } from '@nightwire/vue'
const score = ref(3)
</script>

<template>
  <NwProvider>
    <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
      <div class="flex items-center gap-3">
        <NwRating v-model="score" label="Rate this release" />
        <span class="font-mono text-sm text-fg-muted" aria-live="polite" data-demo-result
          >{{ score }} of 5</span
        >
      </div>
      <NwRating readonly :model-value="3.5" size="sm" label="Average rating" />
    </div>
  </NwProvider>
</template>
