<script setup lang="ts">
import {
  NwMonthPicker,
  NwMonthRangePicker,
  NwYearPicker,
  NwYearRangePicker,
} from '../../../src/components/datetime/index.js'
import { reference } from './shared.js'
</script>
<template>
  <div class="flex flex-wrap gap-10">
    <div class="grid gap-4">
      <h3 class="font-display text-xl font-semibold">Patrol month</h3>
      <NwMonthPicker :default-value="reference" calendar-label="Patrol month" />
      <NwMonthPicker
        :default-placeholder="reference"
        disabled
        calendar-label="Locked patrol month"
      />
    </div>
    <div class="grid gap-4">
      <h3 class="font-display text-xl font-semibold">Contract months</h3>
      <NwMonthRangePicker
        :default-value="{ start: reference.set({ month: 3 }), end: reference.set({ month: 7 }) }"
        calendar-label="Contract months"
      />
      <NwMonthRangePicker
        :default-placeholder="reference"
        disabled
        calendar-label="Locked contract months"
      />
    </div>
    <div class="grid gap-4">
      <h3 class="font-display text-xl font-semibold">Archive year</h3>
      <NwYearPicker :default-value="reference" calendar-label="Archive year" />
      <NwYearPicker
        :default-placeholder="reference"
        disabled
        calendar-label="Locked archive year"
      />
    </div>
    <div class="grid gap-4">
      <h3 class="font-display text-xl font-semibold">Service years</h3>
      <NwYearRangePicker
        :default-value="{
          start: reference.set({ year: 2073 }),
          end: reference.set({ year: 2077 }),
        }"
        calendar-label="Service years"
      />
      <NwYearRangePicker
        :default-placeholder="reference"
        disabled
        calendar-label="Locked service years"
      />
    </div>
  </div>
</template>
