<script setup lang="ts">
import {
  NwProvider,
  NwSplitterGroup,
  NwSplitterPanel,
  NwSplitterResizeHandle,
} from '@nightwire/vue'
</script>

<template>
  <NwProvider>
    <div class="h-48 w-full rounded-md border border-line">
      <NwSplitterGroup direction="horizontal">
        <NwSplitterPanel :default-size="35" :min-size="20" class="bg-canvas-subtle p-4"
          >Relay list</NwSplitterPanel
        >
        <NwSplitterResizeHandle label="Resize relay list and topology" />
        <NwSplitterPanel :default-size="65" :min-size="20" class="p-4">
          Topology map. Focus the grip and use the arrow keys to resize.
        </NwSplitterPanel>
      </NwSplitterGroup>
    </div>
  </NwProvider>
</template>
