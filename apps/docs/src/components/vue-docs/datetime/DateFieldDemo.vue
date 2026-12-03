<script setup lang="ts">
import { shallowRef } from 'vue'
import { NwDateField, NwProvider, type NwDateFieldProps } from '@nightwire/vue'

const value = shallowRef<NwDateFieldProps['modelValue']>()
</script>

<template>
  <NwProvider locale="en-US">
    <div class="grid gap-3">
      <NwDateField v-model="value" aria-label="Certificate expiry" />
      <p class="m-0 text-sm text-fg-muted" role="status">
        Expiry: {{ value?.toString() ?? 'none' }}
      </p>
    </div>
  </NwProvider>
</template>
