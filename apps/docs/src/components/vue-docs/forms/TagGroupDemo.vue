<script setup lang="ts">
import { ref } from 'vue'
import {
  NwProvider,
  NwTagGroup,
  NwTagGroupItem,
  NwTagGroupItemDelete,
  NwTagGroupItemText,
} from '@nightwire/vue'
const nodes = ref(['hel-01', 'fra-02', 'ams-03'])
const selected = ref<string[]>(['hel-01'])
function remove(values: unknown[]) {
  nodes.value = nodes.value.filter((node) => !values.includes(node))
  selected.value = selected.value.filter((node) => !values.includes(node))
}
</script>

<template>
  <NwProvider>
    <div class="grid gap-3">
      <NwTagGroup
        v-model="selected"
        selection-mode="multiple"
        aria-label="Drained nodes"
        @remove="remove"
      >
        <NwTagGroupItem v-for="node in nodes" :key="node" :value="node" :text-value="node">
          <NwTagGroupItemText>{{ node }}</NwTagGroupItemText>
          <NwTagGroupItemDelete :label="`Remove ${node}`" />
        </NwTagGroupItem>
      </NwTagGroup>
      <p class="m-0 text-sm text-fg-muted">Draining: {{ selected.join(', ') || 'none' }}</p>
    </div>
  </NwProvider>
</template>
