<script setup lang="ts">
import { ref } from 'vue'
import { NwProvider, NwSlider } from '@nightwire/vue'
const gain = ref<number[]>([40])
const latency = ref<number[]>([20, 80])
</script>

<template>
  <NwProvider>
    <div class="grid w-full max-w-sm gap-5">
      <div class="grid gap-2">
        <p class="m-0 text-sm text-fg-muted">Uplink gain: {{ gain[0] }}</p>
        <NwSlider v-model="gain" label="Uplink gain" />
      </div>
      <div class="grid gap-2">
        <p class="m-0 text-sm text-fg-muted">
          Latency window: {{ latency[0] }} to {{ latency[1] }} ms
        </p>
        <NwSlider
          v-model="latency"
          :step="5"
          :thumb-labels="['Minimum latency', 'Maximum latency']"
        />
      </div>
    </div>
  </NwProvider>
</template>
