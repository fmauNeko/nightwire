<script setup lang="ts">
import { shallowRef } from 'vue'
import {
  NwDatePicker,
  NwDateRangePicker,
  NwLabel,
  NwProvider,
  type NwDatePickerProps,
} from '@nightwire/vue'

const cutoff = shallowRef<NwDatePickerProps['modelValue']>()
const weekendsOff = (date: { toDate(timeZone: string): Date }) =>
  [0, 6].includes(date.toDate('UTC').getUTCDay())
</script>

<template>
  <NwProvider locale="en-US">
    <div class="flex flex-wrap items-start gap-8">
      <div class="grid gap-2">
        <NwLabel as="span">Release cutoff (weekdays only)</NwLabel>
        <NwDatePicker
          v-model="cutoff"
          label="Release cutoff"
          trigger-label="Choose release cutoff"
          :is-date-unavailable="weekendsOff"
          close-on-select
        />
        <p class="m-0 text-xs text-fg-muted">Value: {{ cutoff?.toString() ?? 'none' }}</p>
      </div>
      <div class="grid gap-2">
        <NwLabel as="span">Canary rollout (two months, small)</NwLabel>
        <NwDateRangePicker
          size="sm"
          label="Canary rollout"
          trigger-label="Choose canary rollout"
          :number-of-months="2"
        />
      </div>
      <div class="grid gap-2">
        <NwLabel as="span">Expired token (invalid)</NwLabel>
        <NwDatePicker invalid label="Expired token" trigger-label="Choose token expiry" />
      </div>
    </div>
  </NwProvider>
</template>
