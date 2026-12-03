<script setup lang="ts">
import { ref } from 'vue'
import {
  NwProvider,
  NwTabs,
  NwTabsContent,
  NwTabsIndicator,
  NwTabsList,
  NwTabsTrigger,
} from '@nightwire/vue'

const view = ref('traffic')
</script>

<template>
  <NwProvider>
    <NwTabs v-model="view" class="w-full max-w-lg">
      <NwTabsList aria-label="Relay views">
        <NwTabsTrigger value="traffic">Traffic</NwTabsTrigger>
        <NwTabsTrigger value="peers">Peers</NwTabsTrigger>
        <NwTabsTrigger value="capture" disabled>Capture</NwTabsTrigger>
        <NwTabsIndicator />
      </NwTabsList>
      <NwTabsContent value="traffic">
        <p class="text-fg-muted">4.2 Gbit/s in, 3.9 Gbit/s out, peak at 21:40 UTC.</p>
      </NwTabsContent>
      <NwTabsContent value="peers">
        <p class="text-fg-muted">ams-01, hel-01 and waw-03 are peered over WireGuard.</p>
      </NwTabsContent>
    </NwTabs>
  </NwProvider>
</template>
