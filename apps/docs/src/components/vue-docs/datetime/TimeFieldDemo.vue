<script setup lang="ts">
import { shallowRef } from 'vue'
import { NwTimeField, NwProvider, type NwTimeFieldProps } from '@nightwire/vue'

const value = shallowRef<NwTimeFieldProps['modelValue']>()
</script>

<template>
  <NwProvider locale="en-US">
    <div class="grid gap-3">
      <NwTimeField v-model="value" :hour-cycle="24" aria-label="Failover time" />
      <p class="m-0 text-sm text-fg-muted" role="status">
        Failover: {{ value?.toString() ?? 'none' }}
      </p>
    </div>
  </NwProvider>
</template>
