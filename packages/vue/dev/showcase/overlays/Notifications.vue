<script setup lang="ts">
import { ref } from 'vue'
import {
  NwButton,
  NwCommandPalette,
  NwToast,
  NwToastAction,
  NwToastClose,
  NwToastDescription,
  NwToastTitle,
  NwToaster,
  useToast,
  type NwToastIntent,
} from '../../../src/index.js'

const { toast, dismiss } = useToast()
const standalone = ref(false)
const intents: NwToastIntent[] = ['primary', 'info', 'success', 'warning', 'danger']
const commands = [
  { value: 'terminal', label: 'Open terminal', keywords: ['shell'] },
  { value: 'settings', label: 'Open settings', keywords: ['preferences'] },
  { value: 'sync', label: 'Sync mirrors', disabled: true },
]

function notify(intent: NwToastIntent) {
  toast({ title: `Route ${intent}`, description: 'Applied to 4 nodes.', intent })
}
</script>
<template>
  <div class="grid gap-4">
    <h3 class="font-display text-xl font-semibold">Notifications and commands</h3>
    <div class="flex flex-wrap items-center gap-3">
      <NwButton
        v-for="intent in intents"
        :key="intent"
        :intent="intent"
        variant="soft"
        @click="notify(intent)"
      >
        Toast {{ intent }}
      </NwButton>
      <NwButton
        variant="outline"
        intent="neutral"
        @click="
          toast({
            title: 'Node removed',
            action: { label: 'Undo', onClick: () => toast({ title: 'Node restored' }) },
          })
        "
      >
        Toast with action
      </NwButton>
      <NwButton variant="ghost" intent="neutral" @click="dismiss()">Dismiss all</NwButton>
      <NwButton variant="outline" intent="neutral" @click="standalone = true">
        Standalone toast
      </NwButton>
      <NwCommandPalette
        trigger-label="Run command"
        :commands="commands"
        @select="toast({ title: `Command selected: ${$event}` })"
      />
    </div>
    <NwToast v-model:open="standalone" intent="warning" variant="glass">
      <div class="grid min-w-0 flex-1 gap-1">
        <NwToastTitle>Certificate expires soon</NwToastTitle>
        <NwToastDescription>Renew it before Friday.</NwToastDescription>
      </div>
      <NwToastAction alt-text="Renew the certificate" @click="standalone = false"
        >Renew</NwToastAction
      >
      <NwToastClose />
    </NwToast>
    <NwToaster />
  </div>
</template>
