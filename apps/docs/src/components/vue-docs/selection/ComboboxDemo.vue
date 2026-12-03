<script setup lang="ts">
import { ref } from 'vue'
import {
  NwCombobox,
  NwComboboxAnchor,
  NwComboboxCancel,
  NwComboboxContent,
  NwComboboxEmpty,
  NwComboboxGroup,
  NwComboboxInput,
  NwComboboxItem,
  NwComboboxLabel,
  NwComboboxSeparator,
  NwComboboxTrigger,
  NwProvider,
  type NwComboboxProps,
} from '@nightwire/vue'

const endpoints = ['Arc relay', 'Circuit hub', 'Matrix node'] as const
const endpoint = ref<NwComboboxProps['modelValue']>(null)
</script>

<template>
  <NwProvider>
    <div class="w-full max-w-sm space-y-2">
      <NwCombobox v-model="endpoint">
        <NwComboboxAnchor>
          <NwComboboxInput aria-label="Endpoint" placeholder="Search endpoints" />
          <NwComboboxCancel label="Clear endpoint" />
          <NwComboboxTrigger label="Show endpoints" />
        </NwComboboxAnchor>
        <NwComboboxContent aria-label="Endpoints">
          <NwComboboxGroup>
            <NwComboboxLabel>Reachable</NwComboboxLabel>
            <NwComboboxItem v-for="node in endpoints" :key="node" :value="node">{{
              node
            }}</NwComboboxItem>
          </NwComboboxGroup>
          <NwComboboxSeparator />
          <NwComboboxGroup>
            <NwComboboxLabel>Offline</NwComboboxLabel>
            <NwComboboxItem value="Ice relay" disabled>Ice relay</NwComboboxItem>
          </NwComboboxGroup>
          <NwComboboxEmpty>No matching endpoints.</NwComboboxEmpty>
        </NwComboboxContent>
      </NwCombobox>
      <p class="text-sm text-fg-muted" role="status">Endpoint: {{ endpoint ?? 'None' }}</p>
    </div>
  </NwProvider>
</template>
