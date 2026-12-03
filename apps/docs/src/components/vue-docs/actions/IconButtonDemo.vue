<script setup lang="ts">
import { Minus, Plus, Power } from '@lucide/vue'
import { ref } from 'vue'
import { NwIconButton, NwProvider } from '@nightwire/vue'
const nodes = ref(3)
</script>

<template>
  <NwProvider>
    <div class="flex flex-wrap items-center gap-3">
      <NwIconButton
        label="Remove node"
        variant="outline"
        intent="neutral"
        :disabled="nodes === 0"
        @click="nodes--"
        ><Minus aria-hidden="true"
      /></NwIconButton>
      <output class="min-w-20 text-center font-mono text-sm" aria-live="polite" data-demo-result
        >{{ nodes }} nodes</output
      >
      <NwIconButton label="Add node" cut @click="nodes++"><Plus aria-hidden="true" /></NwIconButton>
      <NwIconButton label="Power cycle" intent="danger" variant="soft" size="sm"
        ><Power aria-hidden="true"
      /></NwIconButton>
      <NwIconButton label="Restarting" loading variant="ghost"
        ><Power aria-hidden="true"
      /></NwIconButton>
    </div>
  </NwProvider>
</template>
