<script setup lang="ts">
import { CalendarDate, type DateValue } from '@internationalized/date'
import { shallowRef } from 'vue'
import type { DateRange } from 'reka-ui'
import {
  NwCalendar,
  NwRangeCalendar,
  NwDatePicker,
  NwDateRangePicker,
} from '../../src/components/datetime/index.js'
import DatetimeFields from './datetime/Fields.vue'
import DatetimePeriods from './datetime/Periods.vue'
import { reference, sizes, unavailable } from './datetime/shared.js'

const maintenance = shallowRef<DateValue | undefined>(new CalendarDate(2077, 11, 12))
const deployDate = shallowRef<DateValue | undefined>(reference)
const deployWindow = shallowRef<DateRange>({ start: reference, end: reference.add({ days: 4 }) })
</script>

<template>
  <section id="datetime" aria-labelledby="datetime-title" class="grid gap-6">
    <h2 id="datetime-title" class="font-display text-3xl font-semibold">Datetime</h2>
    <div class="grid gap-4">
      <div class="grid gap-5">
        <h3 class="font-display text-xl font-semibold">Maintenance window</h3>
        <div class="flex flex-wrap items-end gap-6">
          <div class="grid gap-1">
            <span class="text-sm font-semibold">Maintenance date</span>
            <NwDatePicker
              v-model="maintenance"
              label="Maintenance date"
              trigger-label="Choose maintenance date"
              close-on-select
            />
          </div>
          <div class="grid gap-1">
            <span class="text-sm font-semibold">Deploy date</span>
            <NwDatePicker
              v-model="deployDate"
              label="Deploy date"
              trigger-label="Choose deploy date"
              :min-value="reference"
              :is-date-unavailable="unavailable"
              close-on-select
            />
          </div>
          <div class="grid gap-1">
            <span class="text-sm font-semibold">Locked record</span>
            <NwDatePicker :default-value="reference" label="Locked date" disabled />
          </div>
        </div>
        <div class="flex flex-wrap items-start gap-6">
          <div v-for="size in sizes" :key="size" class="grid gap-1">
            <span class="text-sm text-fg-muted">{{ size }}</span>
            <NwDatePicker
              :size="size"
              :label="size + ' date picker'"
              :default-placeholder="reference"
            />
          </div>
          <div class="grid gap-1">
            <span class="text-sm text-danger">Deploy date requires review</span>
            <NwDatePicker label="Invalid date" :default-value="reference" invalid />
          </div>
        </div>
      </div>
      <div class="grid gap-5">
        <h3 class="font-display text-xl font-semibold">Deploy window</h3>
        <NwDateRangePicker
          v-model="deployWindow"
          label="Deploy window"
          trigger-label="Choose deploy window"
          :number-of-months="2"
          close-on-select
        />
        <div class="flex flex-wrap items-center gap-6">
          <NwDateRangePicker
            v-for="size in sizes"
            :key="size"
            :size="size"
            :label="size + ' date range picker'"
            :default-placeholder="reference"
          />
          <NwDateRangePicker label="Locked deploy window" :default-value="deployWindow" disabled />
          <NwDateRangePicker label="Invalid deploy window" :default-value="deployWindow" invalid />
        </div>
      </div>
      <div class="flex flex-wrap gap-10">
        <div class="grid gap-4">
          <h3 class="font-display text-xl font-semibold">Calendar</h3>
          <NwCalendar
            :default-value="reference"
            :is-date-unavailable="unavailable"
            :min-value="reference.set({ day: 3 })"
            calendar-label="Available deploy dates"
          />
        </div>
        <div class="grid gap-4">
          <h3 class="font-display text-xl font-semibold">Range calendar</h3>
          <NwRangeCalendar :default-value="deployWindow" calendar-label="Deploy duration" />
        </div>
        <div class="grid gap-4">
          <h3 class="font-display text-xl font-semibold">Current month</h3>
          <NwCalendar calendar-label="Current month" />
        </div>
        <div class="grid gap-4">
          <h3 class="font-display text-xl font-semibold">Locked calendar</h3>
          <NwCalendar :default-placeholder="reference" disabled calendar-label="Locked calendar" />
        </div>
      </div>
      <div class="grid gap-4">
        <h3 class="font-display text-xl font-semibold">Two-month schedule</h3>
        <div class="flex flex-wrap gap-10">
          <NwCalendar
            :default-placeholder="reference"
            :number-of-months="2"
            calendar-label="Two-month deploy schedule"
          />
          <NwRangeCalendar
            :default-placeholder="reference"
            disabled
            calendar-label="Locked deploy duration"
          />
        </div>
      </div>
      <DatetimeFields />
      <DatetimePeriods />
    </div>
  </section>
</template>
