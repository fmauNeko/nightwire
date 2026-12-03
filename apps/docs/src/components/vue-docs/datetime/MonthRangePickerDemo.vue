<script setup lang="ts">
import { shallowRef } from 'vue'
import { NwMonthRangePicker, NwProvider, type NwMonthRangePickerProps } from '@nightwire/vue'

const value = shallowRef<NwMonthRangePickerProps['modelValue']>()
</script>

<template>
  <NwProvider locale="en-US">
    <div class="grid gap-3">
      <NwMonthRangePicker v-model="value" calendar-label="Retention months" />
      <p class="m-0 text-sm text-fg-muted" role="status">
        Retention: {{ value?.start?.toString() ?? '…' }} to {{ value?.end?.toString() ?? '…' }}
      </p>
    </div>
  </NwProvider>
</template>
