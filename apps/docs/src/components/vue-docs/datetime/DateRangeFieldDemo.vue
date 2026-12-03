<script setup lang="ts">
import { shallowRef } from 'vue'
import { NwDateRangeField, NwProvider, type NwDateRangeFieldProps } from '@nightwire/vue'

const value = shallowRef<NwDateRangeFieldProps['modelValue']>()
</script>

<template>
  <NwProvider locale="en-US">
    <div class="grid gap-3">
      <NwDateRangeField v-model="value" aria-label="Lease start and end dates" />
      <p class="m-0 text-sm text-fg-muted" role="status">
        Lease: {{ value?.start?.toString() ?? '…' }} to {{ value?.end?.toString() ?? '…' }}
      </p>
    </div>
  </NwProvider>
</template>
