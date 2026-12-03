<script setup lang="ts">
import { shallowRef } from 'vue'
import { NwYearRangePicker, NwProvider, type NwYearRangePickerProps } from '@nightwire/vue'

const value = shallowRef<NwYearRangePickerProps['modelValue']>()
</script>

<template>
  <NwProvider locale="en-US">
    <div class="grid gap-3">
      <NwYearRangePicker v-model="value" calendar-label="Support years" />
      <p class="m-0 text-sm text-fg-muted" role="status">
        Support: {{ value?.start?.toString() ?? '…' }} to {{ value?.end?.toString() ?? '…' }}
      </p>
    </div>
  </NwProvider>
</template>
