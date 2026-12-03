<script setup lang="ts">
import { ref } from 'vue'
import { NwBadge, NwDataTable, NwProvider } from '@nightwire/vue'
import type { NwColumn, NwSort } from '@nightwire/vue'

interface Deployment {
  readonly id: number
  readonly service: string
  readonly region: string
  readonly minutes: number
  readonly state: 'live' | 'rolling' | 'failed'
}
const rows: readonly Deployment[] = [
  { id: 1, service: 'gateway', region: 'eu-west', minutes: 14, state: 'live' },
  { id: 2, service: 'auth', region: 'us-east', minutes: 3, state: 'rolling' },
  { id: 3, service: 'billing', region: 'ap-south', minutes: 42, state: 'failed' },
  { id: 4, service: 'search', region: 'eu-west', minutes: 27, state: 'live' },
]
const columns: readonly NwColumn<Deployment>[] = [
  { key: 'service', label: 'Service', cell: (row) => row.service, sortable: true },
  { key: 'region', label: 'Region', cell: (row) => row.region },
  { key: 'minutes', label: 'Age (min)', cell: (row) => row.minutes, sortable: true },
  { key: 'state', label: 'State', cell: (row) => row.state },
]
const intents = { live: 'success', rolling: 'info', failed: 'danger' } as const
const sort = ref<NwSort>()
</script>

<template>
  <NwProvider>
    <div class="flex w-full flex-col gap-2">
      <NwDataTable
        v-model:sort="sort"
        caption="Recent deployments"
        :rows="rows"
        :columns="columns"
        :row-key="(row) => row.id"
        hover
      >
        <template #cell="{ row, column }">
          <NwBadge v-if="column.key === 'state'" :intent="intents[row.state]">{{
            row.state
          }}</NwBadge>
          <template v-else>{{ column.cell(row) }}</template>
        </template>
      </NwDataTable>
      <span class="font-mono text-xs text-fg-muted" aria-live="polite" data-demo-result>{{
        sort ? `sorted by ${sort.key}, ${sort.direction}` : 'unsorted'
      }}</span>
    </div>
  </NwProvider>
</template>
