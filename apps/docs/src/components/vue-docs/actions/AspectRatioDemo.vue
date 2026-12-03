<script setup lang="ts">
import { ref } from 'vue'
import { NwAspectRatio, NwProvider, NwToggleGroup, NwToggleGroupItem } from '@nightwire/vue'
const ratio = ref('16/9')
const ratios: Record<string, number> = { '16/9': 16 / 9, '4/3': 4 / 3, '1/1': 1 }
</script>

<template>
  <NwProvider>
    <div class="flex w-full max-w-sm flex-col gap-3">
      <NwToggleGroup v-model="ratio" type="single" size="sm" variant="outline" aria-label="Ratio">
        <NwToggleGroupItem v-for="(_, key) in ratios" :key="key" :value="key">{{
          key
        }}</NwToggleGroupItem>
      </NwToggleGroup>
      <NwAspectRatio :ratio="ratios[ratio] ?? 16 / 9" cut data-demo-result>
        <div
          class="flex size-full items-center justify-center bg-wire font-mono text-sm text-on-primary"
        >
          {{ ratio || '16/9' }} feed
        </div>
      </NwAspectRatio>
    </div>
  </NwProvider>
</template>
