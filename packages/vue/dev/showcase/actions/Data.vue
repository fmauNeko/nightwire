<script setup lang="ts">
import {
  NwCode,
  NwDataTable,
  NwEmpty,
  NwList,
  NwTable,
  NwTableBody,
  NwTableCell,
  NwTableFooter,
  NwTableHead,
  NwTableHeader,
  NwTableRow,
} from '../../../src/index.js'
import type { NwColumn } from '../../../src/index.js'

const rows = [
  { name: 'Circuit', time: 23 },
  { name: 'Arc', time: 7 },
]
const columns: readonly NwColumn<(typeof rows)[number]>[] = [
  { key: 'name', label: 'Zone', cell: (row) => row.name, sortable: true },
  { key: 'time', label: 'Latency (ms)', cell: (row) => row.time, sortable: true },
]
</script>
<template>
  <div class="grid gap-4">
    <h3 class="font-display text-xl font-semibold">Data</h3>
    <NwTable caption="Connection settings" hover>
      <NwTableHeader>
        <NwTableRow>
          <NwTableHead>Setting</NwTableHead>
          <NwTableHead>Value</NwTableHead>
        </NwTableRow>
      </NwTableHeader>
      <NwTableBody>
        <NwTableRow selected>
          <NwTableCell>Transport</NwTableCell>
          <NwTableCell>HTTPS</NwTableCell>
        </NwTableRow>
        <NwTableRow>
          <NwTableCell>Retries</NwTableCell>
          <NwTableCell>3</NwTableCell>
        </NwTableRow>
      </NwTableBody>
      <NwTableFooter>
        <NwTableRow><NwTableCell colspan="2">2 settings</NwTableCell></NwTableRow>
      </NwTableFooter>
    </NwTable>
    <NwDataTable
      caption="Observed latency"
      :rows="rows"
      :columns="columns"
      :row-key="(row) => row.name"
      striped
    />
    <NwDataTable
      caption="Pending measurements"
      :rows="[]"
      :columns="columns"
      :row-key="(row) => row.name"
      empty-text="No measurements pending"
      compact
    />
    <NwEmpty
      title="No replay sessions"
      description="A session will appear here after you start a replay."
    />
    <NwList :items="['Read the endpoint status.', 'Check the logs for details.']" ordered />
    <NwCode block>pnpm --filter @nightwire/vue dev</NwCode>
  </div>
</template>
