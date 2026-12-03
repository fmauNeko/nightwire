<script setup lang="ts">
import { ref } from 'vue'
import { NwLayout, NwProvider, NwToggleGroup, NwToggleGroupItem } from '@nightwire/vue'
const layout = ref<'stack' | 'cluster' | 'grid'>('cluster')
function choose(value: unknown) {
  if (value === 'stack' || value === 'cluster' || value === 'grid') layout.value = value
}
</script>

<template>
  <NwProvider>
    <div class="flex w-full flex-col gap-4">
      <NwToggleGroup
        :model-value="layout"
        type="single"
        size="sm"
        variant="outline"
        aria-label="Arrangement"
        @update:model-value="choose"
      >
        <NwToggleGroupItem value="stack">Stack</NwToggleGroupItem>
        <NwToggleGroupItem value="cluster">Cluster</NwToggleGroupItem>
        <NwToggleGroupItem value="grid">Grid</NwToggleGroupItem>
      </NwToggleGroup>
      <NwLayout :layout="layout" data-demo-result>
        <div
          v-for="name in ['north-1', 'south-2', 'east-1']"
          :key="name"
          class="rounded-md border border-line bg-panel px-3 py-2 font-mono text-sm"
        >
          {{ name }}
        </div>
      </NwLayout>
    </div>
  </NwProvider>
</template>
