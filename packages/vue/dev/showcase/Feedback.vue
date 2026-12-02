<script setup lang="ts">
import { CalendarDate } from '@internationalized/date'
import type { DateValue } from '@internationalized/date'
import { ref, shallowRef } from 'vue'
import {
  NwAccordion,
  NwButton,
  NwCommandPalette,
  NwDataTable,
  NwDatePicker,
  NwDialog,
  NwDrawer,
  NwEmpty,
  NwLayout,
  NwMeter,
  NwPopover,
  NwProgress,
  NwSkeleton,
  NwSpinner,
  NwStat,
  NwSteps,
  NwTable,
  NwToast,
  NwToaster,
  NwTooltip,
  useToast,
} from '../../src/index.js'
import type { NwColumn } from '../../src/index.js'

const toast = useToast()
const directToast = ref(false)
const day = shallowRef<DateValue>(new CalendarDate(2026, 12, 2))
const commands = [
  { value: 'terminal', label: 'Open terminal', keywords: ['shell'] },
  { value: 'settings', label: 'Open settings', keywords: ['preferences'] },
  { value: 'sync', label: 'Sync mirrors', disabled: true },
]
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
  <section id="feedback" aria-labelledby="feedback-title" class="grid gap-6">
    <h2 id="feedback-title" class="font-display text-3xl font-semibold">Overlays and data</h2>
    <NwLayout layout="cluster">
      <NwDialog
        title="Endpoint details"
        description="Inspect the selected endpoint."
        trigger-label="Open dialog"
      >
        <p>Zone: Arc</p>
      </NwDialog>
      <NwDrawer
        title="Connection logs"
        description="Read the latest log entries."
        trigger-label="Open drawer"
      >
        <p>No new events.</p>
      </NwDrawer>
      <NwPopover label="Show address" close-label="Done"><p>arc.node.example</p></NwPopover>
      <NwTooltip text="Shows a hint on hover or focus"
        ><NwButton variant="outline">Show hint</NwButton></NwTooltip
      >
      <NwCommandPalette
        trigger-label="Run command"
        :commands="commands"
        @select="toast.add({ title: `Command selected: ${$event}` })"
      />
      <NwButton
        variant="outline"
        @click="
          toast.add({
            title: 'Settings saved',
            description: 'The new route applies to new connections.',
            intent: 'success',
          })
        "
        >Queue notification</NwButton
      >
      <NwButton variant="outline" @click="directToast = true">Show standalone toast</NwButton>
      <NwToast
        v-model:open="directToast"
        title="Connection lost"
        description="Retry the current connection."
        intent="danger"
      />
      <NwToaster />
    </NwLayout>
    <NwLayout layout="grid">
      <div class="grid gap-1">
        <span class="text-sm font-semibold">Maintenance date</span>
        <NwDatePicker v-model="day" label="Maintenance date" />
      </div>
      <div class="grid gap-3">
        <span class="text-sm font-semibold">Archive export</span>
        <NwProgress label="Export progress" :value="62" />
        <NwProgress label="Waiting for export size" />
      </div>
      <div class="grid gap-1">
        <span class="text-sm font-semibold">Storage use</span>
        <NwMeter label="Storage use" :value="72" :low="55" :high="85" :optimum="25" />
      </div>
    </NwLayout>
    <NwLayout layout="grid">
      <div class="grid gap-3" aria-busy="true">
        <NwSpinner label="Loading endpoint status" />
        <NwSkeleton />
        <NwSkeleton shape="block" />
      </div>
      <NwEmpty
        title="No replay sessions"
        description="A session will appear here after you start a replay."
      />
      <NwStat label="Round-trip time" :value="7" detail="Milliseconds for the Arc endpoint" />
    </NwLayout>
    <NwSteps :items="['Select endpoint', 'Review route', 'Confirm changes']" :current="1" />
    <NwAccordion
      :items="[
        { value: 'routing', label: 'Routing rules' },
        { value: 'checks', label: 'Health checks' },
        { value: 'audit', label: 'Audit logs', disabled: true },
      ]"
    >
      <template #routing>Requests follow the lowest-latency available route.</template>
      <template #checks>Connectivity is checked before failover.</template>
    </NwAccordion>
    <NwTable caption="Connection settings">
      <thead>
        <tr>
          <th scope="col">Setting</th>
          <th scope="col">Value</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Transport</td>
          <td>HTTPS</td>
        </tr>
      </tbody>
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
    />
  </section>
</template>
