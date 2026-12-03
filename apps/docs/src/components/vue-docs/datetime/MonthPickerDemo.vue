<script setup lang="ts">
import { shallowRef } from 'vue'
import { NwMonthPicker, NwProvider, type NwMonthPickerProps } from '@nightwire/vue'

const value = shallowRef<NwMonthPickerProps['modelValue']>()
</script>

<template>
  <NwProvider locale="en-US">
    <div class="grid gap-3">
      <NwMonthPicker v-model="value" calendar-label="Billing month" />
      <p class="m-0 text-sm text-fg-muted" role="status">
        Billing month:
        {{ value ? `${value.year}-${String(value.month).padStart(2, '0')}` : 'none' }}
      </p>
    </div>
  </NwProvider>
</template>
