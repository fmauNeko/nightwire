<script setup lang="ts">
import { NwButton, useToast } from '@nightwire/vue'

// useToast reads the queue of the nearest NwProvider, so it runs in a child of the provider.
const { toast, dismiss, toasts } = useToast()
let count = 0

function notify(): void {
  count += 1
  toast({
    title: `Relay ${count} online`,
    description: 'Traffic is routing through the new node.',
    intent: 'success',
    duration: 0,
  })
}
</script>

<template>
  <div class="grid gap-3">
    <div class="flex flex-wrap gap-2">
      <NwButton intent="primary" variant="solid" @click="notify">Queue a toast</NwButton>
      <NwButton variant="outline" :disabled="toasts.length === 0" @click="dismiss(toasts[0]?.id)">
        Dismiss oldest
      </NwButton>
      <NwButton variant="ghost" :disabled="toasts.length === 0" @click="dismiss()">
        Dismiss all
      </NwButton>
    </div>
    <ul class="m-0 grid list-none gap-1 p-0 font-mono text-xs text-fg-muted">
      <li v-for="item in toasts" :key="item.id">
        {{ item.id }}: {{ item.title }} ({{ item.open ? 'open' : 'closing' }})
      </li>
      <li v-if="toasts.length === 0">The queue is empty.</li>
    </ul>
  </div>
</template>
