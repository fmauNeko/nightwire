<script setup lang="ts">
import { shallowRef } from 'vue'
import { NwTimeRangeField, NwProvider, type NwTimeRangeFieldProps } from '@nightwire/vue'

const value = shallowRef<NwTimeRangeFieldProps['modelValue']>()
</script>

<template>
  <NwProvider locale="en-US">
    <div class="grid gap-3">
      <NwTimeRangeField v-model="value" :hour-cycle="24" aria-label="Quiet hours start and end" />
      <p class="m-0 text-sm text-fg-muted" role="status">
        Quiet hours: {{ value?.start?.toString() ?? '…' }} to {{ value?.end?.toString() ?? '…' }}
      </p>
    </div>
  </NwProvider>
</template>
