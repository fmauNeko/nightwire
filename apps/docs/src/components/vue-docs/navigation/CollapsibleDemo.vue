<script setup lang="ts">
import { ref } from 'vue'
import {
  NwCollapsible,
  NwCollapsibleContent,
  NwCollapsibleTrigger,
  NwProvider,
} from '@nightwire/vue'

const open = ref(false)
</script>

<template>
  <NwProvider>
    <NwCollapsible v-model:open="open" class="w-full max-w-lg">
      <NwCollapsibleTrigger>{{ open ? 'Hide' : 'Show' }} raw handshake</NwCollapsibleTrigger>
      <NwCollapsibleContent>
        <p class="px-3 py-4 font-mono text-sm text-fg-muted">
          initiation 148 B · response 92 B · keepalive every 25 s
        </p>
      </NwCollapsibleContent>
    </NwCollapsible>
  </NwProvider>
</template>
