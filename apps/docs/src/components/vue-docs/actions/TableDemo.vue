<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  NwBadge,
  NwProvider,
  NwTable,
  NwTableBody,
  NwTableCell,
  NwTableFooter,
  NwTableHead,
  NwTableHeader,
  NwTableRow,
} from '@nightwire/vue'

const relays = [
  { name: 'north-1', latency: 12, healthy: true },
  { name: 'south-2', latency: 48, healthy: false },
  { name: 'east-1', latency: 21, healthy: true },
] as const
const direction = ref<'ascending' | 'descending'>('ascending')
const rows = computed(() =>
  relays.toSorted((a, b) =>
    direction.value === 'ascending' ? a.latency - b.latency : b.latency - a.latency,
  ),
)
</script>

<template>
  <NwProvider>
    <NwTable caption="Relays by latency" striped hover>
      <NwTableHeader>
        <NwTableRow>
          <NwTableHead>Relay</NwTableHead>
          <NwTableHead :sort="direction">
            <button
              type="button"
              class="cursor-pointer bg-transparent p-0 font-[inherit] text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              @click="direction = direction === 'ascending' ? 'descending' : 'ascending'"
            >
              Latency
            </button>
          </NwTableHead>
          <NwTableHead>Status</NwTableHead>
        </NwTableRow>
      </NwTableHeader>
      <NwTableBody>
        <NwTableRow v-for="relay in rows" :key="relay.name" :selected="relay.name === 'north-1'">
          <NwTableCell class="font-mono">{{ relay.name }}</NwTableCell>
          <NwTableCell class="font-mono">{{ relay.latency }} ms</NwTableCell>
          <NwTableCell>
            <NwBadge :intent="relay.healthy ? 'success' : 'danger'" dot>{{
              relay.healthy ? 'Healthy' : 'Down'
            }}</NwBadge>
          </NwTableCell>
        </NwTableRow>
      </NwTableBody>
      <NwTableFooter>
        <NwTableRow>
          <NwTableCell colspan="3">3 relays · north-1 is pinned</NwTableCell>
        </NwTableRow>
      </NwTableFooter>
    </NwTable>
  </NwProvider>
</template>
