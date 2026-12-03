<script setup lang="ts">
import { shallowRef } from 'vue'
import { NwDatePicker, NwProvider, type NwDatePickerProps } from '@nightwire/vue'

const value = shallowRef<NwDatePickerProps['modelValue']>()
</script>

<template>
  <NwProvider locale="en-US">
    <div class="grid gap-3">
      <NwDatePicker
        v-model="value"
        label="Launch date"
        trigger-label="Choose launch date"
        close-on-select
      />
      <p class="m-0 text-sm text-fg-muted" role="status">
        Launch: {{ value?.toString() ?? 'none' }}
      </p>
    </div>
  </NwProvider>
</template>
