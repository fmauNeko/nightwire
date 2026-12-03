<script setup lang="ts">
import { shallowRef } from 'vue'
import { NwRangeCalendar, NwProvider, type NwRangeCalendarProps } from '@nightwire/vue'

const value = shallowRef<NwRangeCalendarProps['modelValue']>()
</script>

<template>
  <NwProvider locale="en-US">
    <div class="grid gap-3">
      <NwRangeCalendar v-model="value" calendar-label="Deploy freeze window" />
      <p class="m-0 text-sm text-fg-muted" role="status">
        Freeze: {{ value?.start?.toString() ?? '…' }} to {{ value?.end?.toString() ?? '…' }}
      </p>
    </div>
  </NwProvider>
</template>
