<script setup lang="ts">
import { shallowRef } from 'vue'
import {
  NwDateField,
  NwDateRangeField,
  NwLabel,
  NwProvider,
  NwTimeField,
  NwTimeRangeField,
  type NwDateFieldProps,
  type NwTimeFieldProps,
} from '@nightwire/vue'

const rotation = shallowRef<NwDateFieldProps['modelValue']>()
const cutover = shallowRef<NwTimeFieldProps['modelValue']>()
</script>

<template>
  <NwProvider locale="en-US">
    <div class="grid w-full max-w-lg gap-5">
      <div class="grid gap-2">
        <NwLabel as="span">Key rotation (small)</NwLabel>
        <NwDateField v-model="rotation" size="sm" aria-label="Key rotation" />
        <p class="m-0 text-xs text-fg-muted">Value: {{ rotation?.toString() ?? 'incomplete' }}</p>
      </div>
      <div class="grid gap-2">
        <NwLabel as="span">Cutover time (large, seconds)</NwLabel>
        <NwTimeField
          v-model="cutover"
          size="lg"
          granularity="second"
          :hour-cycle="24"
          aria-label="Cutover time"
        />
        <p class="m-0 text-xs text-fg-muted">Value: {{ cutover?.toString() ?? 'incomplete' }}</p>
      </div>
      <div class="grid gap-2">
        <NwLabel as="span">Audit period (invalid)</NwLabel>
        <NwDateRangeField invalid aria-label="Audit period" aria-describedby="audit-error" />
        <p id="audit-error" class="m-0 text-xs text-danger">Enter both audit dates.</p>
      </div>
      <div class="grid gap-2">
        <NwLabel as="span">Locked shift (disabled)</NwLabel>
        <NwTimeRangeField disabled :hour-cycle="24" aria-label="Locked shift" />
      </div>
    </div>
  </NwProvider>
</template>
