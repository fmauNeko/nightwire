<script setup lang="ts">
import { Save } from '@lucide/vue'
import { ref } from 'vue'
import {
  NwProvider,
  NwToolbar,
  NwToolbarButton,
  NwToolbarLink,
  NwToolbarSeparator,
  NwToolbarToggleGroup,
  NwToolbarToggleItem,
} from '@nightwire/vue'
const channel = ref('stable')
const saved = ref(0)
</script>

<template>
  <NwProvider>
    <div class="flex flex-col gap-3">
      <NwToolbar aria-label="Release tools" class="flex-wrap">
        <NwToolbarToggleGroup v-model="channel" type="single" aria-label="Channel">
          <NwToolbarToggleItem value="stable">Stable</NwToolbarToggleItem>
          <NwToolbarToggleItem value="canary">Canary</NwToolbarToggleItem>
        </NwToolbarToggleGroup>
        <NwToolbarSeparator />
        <NwToolbarButton @click="saved++"><Save aria-hidden="true" /> Save</NwToolbarButton>
        <NwToolbarButton intent="primary" variant="soft">Publish</NwToolbarButton>
        <NwToolbarLink href="/vue/">Guide</NwToolbarLink>
      </NwToolbar>
      <span class="text-sm text-fg-muted" aria-live="polite" data-demo-result
        >Channel {{ channel || 'none' }} · saved {{ saved }} times</span
      >
    </div>
  </NwProvider>
</template>
