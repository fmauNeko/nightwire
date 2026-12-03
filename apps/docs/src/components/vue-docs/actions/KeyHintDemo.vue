<script setup lang="ts">
import { ref } from 'vue'
import { NwButton, NwKeyHint, NwProvider } from '@nightwire/vue'
const locked = ref(false)
</script>

<template>
  <NwProvider>
    <div class="flex flex-col gap-3">
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
        <NwKeyHint :keys="['Ctrl', 'K']" label="Command palette" highlight />
        <NwKeyHint :keys="['G', 'R']" label="Go to relays" size="sm" />
        <NwKeyHint :keys="['Shift', 'D']" label="Deploy" :disabled="locked" data-demo-result />
      </div>
      <NwButton
        size="sm"
        variant="outline"
        intent="neutral"
        class="self-start"
        :aria-pressed="locked"
        @click="locked = !locked"
        >{{ locked ? 'Unlock deploys' : 'Lock deploys' }}</NwButton
      >
    </div>
  </NwProvider>
</template>
