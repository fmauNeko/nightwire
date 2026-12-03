<script setup lang="ts">
import { shallowRef } from 'vue'
import {
  NwMonthPicker,
  NwMonthRangePicker,
  NwProvider,
  NwYearPicker,
  NwYearRangePicker,
  type NwMonthPickerProps,
  type NwYearPickerProps,
} from '@nightwire/vue'

const months = shallowRef<NwMonthPickerProps['modelValue']>([])
const year = shallowRef<NwYearPickerProps['modelValue']>()
const list = (value: NwMonthPickerProps['modelValue']) =>
  Array.isArray(value) && value.length > 0
    ? value.map((m) => `${m.year}-${String(m.month).padStart(2, '0')}`).join(', ')
    : 'none'
</script>

<template>
  <NwProvider locale="en-US">
    <div class="flex flex-wrap items-start gap-8">
      <div class="grid gap-2">
        <NwMonthPicker
          v-model="months"
          multiple
          :is-month-unavailable="(date) => date.month === 12"
          calendar-label="Patch months"
        />
        <p class="m-0 text-xs text-fg-muted">Months: {{ list(months) }}</p>
      </div>
      <NwMonthRangePicker :maximum-months="3" calendar-label="Quarter months" />
      <div class="grid gap-2">
        <NwYearPicker v-model="year" :years-per-page="9" calendar-label="Fiscal year" />
        <p class="m-0 text-xs text-fg-muted">Year: {{ year?.year ?? 'none' }}</p>
      </div>
      <NwYearRangePicker readonly calendar-label="Frozen contract years" />
    </div>
  </NwProvider>
</template>
