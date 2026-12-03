<script setup lang="ts">
import { ref } from 'vue'
import { NwToaster, useToast, type NwToasterProps } from '../../../src/components/overlays/index.js'

defineProps<{ position?: NwToasterProps['position'] }>()

const { toast, dismiss, toasts } = useToast()
const undoCount = ref(0)
const firstId = ref<string>()

function save(title: string): void {
  const id = toast({ title, description: 'Applied to 4 nodes.', intent: 'success' })
  firstId.value ??= id
}

function dismissFirst(): void {
  if (firstId.value !== undefined) dismiss(firstId.value)
}
</script>

<template>
  <NwToaster :position="position" />
  <button type="button" @click="save('Route saved')">Save route</button>
  <button type="button" @click="save('Cache purged')">Purge cache</button>
  <button
    type="button"
    @click="
      toast({ title: 'Relay offline', description: 'Retrying in 10 seconds.', intent: 'danger' })
    "
  >
    Go offline
  </button>
  <button
    type="button"
    @click="toast({ title: 'Node removed', action: { label: 'Undo', onClick: () => undoCount++ } })"
  >
    Remove node
  </button>
  <button type="button" @click="toast({ title: 'Quick ping', duration: 120 })">Ping</button>
  <button type="button" @click="dismissFirst">Dismiss first</button>
  <button type="button" @click="dismiss()">Dismiss all</button>
  <p data-testid="undo-count">{{ undoCount }}</p>
  <p data-testid="open-count">{{ toasts.filter((item) => item.open).length }}</p>
</template>
