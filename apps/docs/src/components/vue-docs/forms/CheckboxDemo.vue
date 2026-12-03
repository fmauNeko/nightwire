<script setup lang="ts">
import { computed, ref } from 'vue'
import { NwCheckbox, NwCheckboxGroup, NwProvider } from '@nightwire/vue'

const alerts = ['latency', 'loss', 'faults'] as const
const enabled = ref<string[]>(['latency'])
const allEnabled = computed(() =>
  enabled.value.length === 0
    ? false
    : enabled.value.length === alerts.length
      ? true
      : 'indeterminate',
)
function toggleAll(value: boolean | 'indeterminate') {
  enabled.value = value === true ? [...alerts] : []
}
</script>

<template>
  <NwProvider>
    <div class="grid gap-3">
      <NwCheckbox :model-value="allEnabled" label="Every alert" @update:model-value="toggleAll" />
      <NwCheckboxGroup v-model="enabled" aria-label="Alerts" class="ps-6">
        <NwCheckbox value="latency" label="Latency above 100 ms" />
        <NwCheckbox value="loss" label="Packet loss" intent="warning" />
        <NwCheckbox value="faults" label="Hardware faults" intent="danger" />
      </NwCheckboxGroup>
      <p class="m-0 text-sm text-fg-muted">Enabled: {{ enabled.join(', ') || 'none' }}</p>
    </div>
  </NwProvider>
</template>
