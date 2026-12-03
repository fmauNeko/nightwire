<script setup lang="ts">
import { Time } from '@internationalized/date'
import type { DateRange, TimeValue } from 'reka-ui'
import { shallowRef } from 'vue'
import {
  NwDateField,
  NwDateRangeField,
  NwTimeField,
  NwTimeRangeField,
} from '../../../src/components/datetime/index.js'
import { reference, sizes } from './shared.js'

const deployWindow = shallowRef<DateRange>({ start: reference, end: reference.add({ days: 4 }) })
const curfew = shallowRef<{ start: TimeValue | undefined; end: TimeValue | undefined }>({
  start: new Time(22),
  end: new Time(23, 59),
})
</script>
<template>
  <div class="grid gap-4">
    <div class="grid gap-4">
      <h3 class="font-display text-xl font-semibold">Date field</h3>
      <div class="flex flex-wrap items-center gap-4">
        <NwDateField
          v-for="size in sizes"
          :key="size"
          :size="size"
          :default-value="reference"
          :aria-label="size + ' birth date'"
        />
        <NwDateField :default-placeholder="reference" aria-label="Empty birth date" />
        <NwDateField :default-value="reference" aria-label="Invalid birth date" invalid />
        <NwDateField :default-value="reference" aria-label="Locked birth date" disabled />
        <NwDateField :default-value="reference" aria-label="Read-only birth date" readonly />
      </div>
    </div>
    <div class="grid gap-4">
      <h3 class="font-display text-xl font-semibold">Date range field</h3>
      <div class="flex flex-wrap items-center gap-4">
        <NwDateRangeField
          v-for="size in sizes"
          :key="size"
          :size="size"
          :default-value="deployWindow"
          :aria-label="size + ' deploy dates'"
        />
        <NwDateRangeField :default-placeholder="reference" aria-label="Empty deploy dates" />
        <NwDateRangeField :default-value="deployWindow" aria-label="Invalid deploy dates" invalid />
        <NwDateRangeField :default-value="deployWindow" aria-label="Locked deploy dates" disabled />
      </div>
    </div>
    <div class="grid gap-4">
      <h3 class="font-display text-xl font-semibold">Event start time</h3>
      <div class="flex flex-wrap items-center gap-4">
        <NwTimeField
          v-for="size in sizes"
          :key="size"
          :size="size"
          :default-value="new Time(18, 30)"
          :hour-cycle="24"
          :aria-label="size + ' event start time'"
        />
        <NwTimeField :default-placeholder="new Time(18)" aria-label="Empty start time" />
        <NwTimeField
          :default-value="new Time(18, 30, 45)"
          granularity="second"
          aria-label="Precise start time"
        />
        <NwTimeField :default-value="new Time(18)" aria-label="Invalid start time" invalid />
        <NwTimeField :default-value="new Time(18)" aria-label="Locked start time" disabled />
      </div>
    </div>
    <div class="grid gap-4">
      <h3 class="font-display text-xl font-semibold">Quiet hours</h3>
      <div class="flex flex-wrap items-center gap-4">
        <NwTimeRangeField
          v-for="size in sizes"
          :key="size"
          v-model="curfew"
          :size="size"
          :hour-cycle="24"
          :aria-label="size + ' quiet hours range'"
        />
        <NwTimeRangeField :default-placeholder="new Time(22)" aria-label="Empty quiet hours" />
        <NwTimeRangeField :default-value="curfew" aria-label="Invalid quiet hours" invalid />
        <NwTimeRangeField :default-value="curfew" aria-label="Locked quiet hours" disabled />
      </div>
    </div>
  </div>
</template>
