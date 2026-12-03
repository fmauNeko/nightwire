<script setup lang="ts">
import { shallowRef } from 'vue'
import { NwCalendar, NwProvider, type NwCalendarProps } from '@nightwire/vue'

const value = shallowRef<NwCalendarProps['modelValue']>()
</script>

<template>
  <NwProvider locale="en-US">
    <div class="grid gap-3">
      <NwCalendar v-model="value" calendar-label="Relay maintenance date" />
      <p class="m-0 text-sm text-fg-muted" role="status">
        Maintenance: {{ value?.toString() ?? 'none' }}
      </p>
    </div>
  </NwProvider>
</template>
