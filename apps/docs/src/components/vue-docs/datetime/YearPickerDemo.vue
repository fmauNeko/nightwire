<script setup lang="ts">
import { shallowRef } from 'vue'
import { NwYearPicker, NwProvider, type NwYearPickerProps } from '@nightwire/vue'

const value = shallowRef<NwYearPickerProps['modelValue']>()
</script>

<template>
  <NwProvider locale="en-US">
    <div class="grid gap-3">
      <NwYearPicker v-model="value" calendar-label="Archive year" />
      <p class="m-0 text-sm text-fg-muted" role="status">Archive: {{ value?.year ?? 'none' }}</p>
    </div>
  </NwProvider>
</template>
