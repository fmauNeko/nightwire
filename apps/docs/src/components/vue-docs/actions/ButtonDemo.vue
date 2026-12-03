<script setup lang="ts">
import { ref } from 'vue'
import { NwButton, NwButtonGroup, NwProvider } from '@nightwire/vue'
const deployed = ref(false)
</script>

<template>
  <NwProvider>
    <div class="flex flex-wrap items-center gap-4">
      <NwButton cut glow="sm" @click="deployed = !deployed">{{
        deployed ? 'Roll back' : 'Deploy relay'
      }}</NwButton>
      <NwButtonGroup label="Relay actions">
        <NwButton variant="outline" intent="neutral">Preview</NwButton>
        <NwButton variant="outline" intent="neutral">Diff</NwButton>
        <NwButton variant="outline" intent="danger" disabled>Purge</NwButton>
      </NwButtonGroup>
      <NwButton variant="soft" intent="secondary" wire>Wire edge</NwButton>
      <NwButton variant="ghost" intent="tertiary" size="sm">Ghost</NwButton>
      <NwButton loading>Syncing</NwButton>
      <span role="status" class="text-sm text-fg-muted" data-demo-result>{{
        deployed ? 'Relay deployed to north edge' : 'No active deployment'
      }}</span>
    </div>
  </NwProvider>
</template>
