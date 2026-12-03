<script setup lang="ts">
import { ref, useId } from 'vue'
import {
  NwLabel,
  NwProvider,
  NwSelect,
  NwSelectContent,
  NwSelectGroup,
  NwSelectItem,
  NwSelectLabel,
  NwSelectSeparator,
  NwSelectTrigger,
  NwSelectValue,
} from '@nightwire/vue'

const zone = ref('arc')
const id = useId()
</script>

<template>
  <NwProvider>
    <div class="w-full max-w-sm space-y-2">
      <NwLabel :for="id">Routing zone</NwLabel>
      <NwSelect v-model="zone" name="zone">
        <NwSelectTrigger :id="id"><NwSelectValue placeholder="Choose a zone" /></NwSelectTrigger>
        <NwSelectContent aria-label="Routing zones">
          <NwSelectGroup>
            <NwSelectLabel>Reachable</NwSelectLabel>
            <NwSelectItem value="arc">Arc district</NwSelectItem>
            <NwSelectItem value="circuit">Circuit district</NwSelectItem>
            <NwSelectItem value="flare" disabled>Flare district (locked)</NwSelectItem>
          </NwSelectGroup>
          <NwSelectSeparator />
          <NwSelectItem value="steel">Steel perimeter</NwSelectItem>
        </NwSelectContent>
      </NwSelect>
      <p class="text-sm text-fg-muted" role="status">Active zone: {{ zone }}</p>
    </div>
  </NwProvider>
</template>
