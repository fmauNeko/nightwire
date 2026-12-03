<script setup lang="ts">
import { shallowRef } from 'vue'
import { NwDateRangePicker, NwProvider, type NwDateRangePickerProps } from '@nightwire/vue'

const value = shallowRef<NwDateRangePickerProps['modelValue']>()
</script>

<template>
  <NwProvider locale="en-US">
    <div class="grid gap-3">
      <NwDateRangePicker
        v-model="value"
        label="Incident window"
        trigger-label="Choose incident window"
        close-on-select
      />
      <p class="m-0 text-sm text-fg-muted" role="status">
        Window: {{ value?.start?.toString() ?? '…' }} to {{ value?.end?.toString() ?? '…' }}
      </p>
    </div>
  </NwProvider>
</template>
