<script setup lang="ts">
import { ref } from 'vue'
import {
  NwMenubar,
  NwMenubarCheckboxItem,
  NwMenubarContent,
  NwMenubarItem,
  NwMenubarLabel,
  NwMenubarMenu,
  NwMenubarRadioGroup,
  NwMenubarRadioItem,
  NwMenubarSeparator,
  NwMenubarShortcut,
  NwMenubarSub,
  NwMenubarSubContent,
  NwMenubarSubTrigger,
  NwMenubarTrigger,
  NwProvider,
} from '@nightwire/vue'

const last = ref('none')
const showLatency = ref(true)
const range = ref('1h')
</script>

<template>
  <NwProvider>
    <div class="grid gap-3">
      <NwMenubar>
        <NwMenubarMenu value="topology">
          <NwMenubarTrigger>Topology</NwMenubarTrigger>
          <NwMenubarContent>
            <NwMenubarItem @select="last = 'new snapshot'">
              New snapshot
              <NwMenubarShortcut>Ctrl+N</NwMenubarShortcut>
            </NwMenubarItem>
            <NwMenubarSub>
              <NwMenubarSubTrigger>Open recent</NwMenubarSubTrigger>
              <NwMenubarSubContent>
                <NwMenubarItem @select="last = 'opened eu-west'">eu-west</NwMenubarItem>
                <NwMenubarItem @select="last = 'opened eu-north'">eu-north</NwMenubarItem>
              </NwMenubarSubContent>
            </NwMenubarSub>
            <NwMenubarSeparator />
            <NwMenubarItem disabled>Export</NwMenubarItem>
          </NwMenubarContent>
        </NwMenubarMenu>
        <NwMenubarMenu value="view">
          <NwMenubarTrigger>View</NwMenubarTrigger>
          <NwMenubarContent>
            <NwMenubarCheckboxItem v-model="showLatency">Latency overlay</NwMenubarCheckboxItem>
            <NwMenubarSeparator />
            <NwMenubarLabel>Time range</NwMenubarLabel>
            <NwMenubarRadioGroup v-model="range">
              <NwMenubarRadioItem value="1h">Last hour</NwMenubarRadioItem>
              <NwMenubarRadioItem value="24h">Last 24 hours</NwMenubarRadioItem>
            </NwMenubarRadioGroup>
          </NwMenubarContent>
        </NwMenubarMenu>
      </NwMenubar>
      <output class="text-sm text-fg-muted"
        >Last action: {{ last }} · latency: {{ showLatency }} · range: {{ range }}</output
      >
    </div>
  </NwProvider>
</template>
