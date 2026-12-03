<script setup lang="ts">
import { ref } from 'vue'
import { NwButton, useToast } from '@nightwire/vue'

const { toast, dismiss } = useToast()
const pushes = ref(0)

function push(): void {
  pushes.value += 1
  toast({
    title: 'Config pushed',
    description: 'Routing table v42 is live on 12 relays.',
    intent: 'success',
    action: { label: 'Roll back', onClick: () => (pushes.value -= 1) },
  })
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <NwButton @click="push">Push config</NwButton>
    <NwButton
      intent="warning"
      variant="outline"
      @click="
        toast({
          title: 'Latency rising',
          description: 'eu-central is 30 ms above its baseline.',
          intent: 'warning',
        })
      "
    >
      Warn
    </NwButton>
    <NwButton variant="ghost" intent="neutral" @click="dismiss()">Dismiss all</NwButton>
    <output class="text-sm text-fg-muted">{{ pushes }} pushes live</output>
  </div>
</template>
