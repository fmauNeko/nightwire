<script setup lang="ts">
import { ref } from 'vue'
import { NwButton, NwFlavorSelect, NwProvider } from '../../src/index.js'
import type { FlavorName } from '../../src/index.js'

const scopedFlavor = ref<FlavorName>('lumen')
</script>
<template>
  <section id="foundations" aria-labelledby="foundations-title" class="grid gap-6">
    <h2 id="foundations-title" class="font-display text-3xl font-semibold">Foundations</h2>
    <NwProvider
      v-model:flavor="scopedFlavor"
      class="grid max-w-lg justify-items-start gap-3 rounded-lg border border-line bg-canvas p-4 text-fg"
    >
      <p>A nested provider themes only its own content and inherits the page accent.</p>
      <NwFlavorSelect v-model="scopedFlavor" label="Scoped flavor" class="justify-self-stretch" />
      <NwButton>Scoped action</NwButton>
    </NwProvider>
  </section>
</template>
