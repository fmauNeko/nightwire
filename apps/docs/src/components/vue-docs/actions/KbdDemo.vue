<script setup lang="ts">
import { ref } from 'vue'
import { NwKbd, NwProvider } from '@nightwire/vue'
const last = ref('')
function record(event: KeyboardEvent) {
  if (event.key === 'Tab') return
  last.value = event.key.length === 1 ? event.key.toUpperCase() : event.key
}
</script>

<template>
  <NwProvider>
    <div class="flex flex-wrap items-center gap-4">
      <span class="flex items-center gap-1.5">
        <NwKbd size="sm">Ctrl</NwKbd><NwKbd size="sm">K</NwKbd>
      </span>
      <NwKbd>Esc</NwKbd>
      <NwKbd size="lg" highlight>Enter</NwKbd>
      <div
        tabindex="0"
        role="group"
        aria-label="Key tester: focus and press a key"
        class="flex items-center gap-2 rounded-md border border-line px-3 py-2 text-sm text-fg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        @keydown="record"
      >
        Focus here and press a key:
        <NwKbd v-if="last" highlight data-demo-result>{{ last }}</NwKbd>
        <span v-else data-demo-result>none yet</span>
      </div>
    </div>
  </NwProvider>
</template>
