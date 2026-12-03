<script setup lang="ts">
// Island demo for the Vue islands page, which shows this file's source verbatim.
import { computed, ref } from 'vue'
import {
  NwLabel,
  NwProvider,
  NwRadioGroup,
  NwRadioGroupItem,
  NwSlider,
  NwSwitch,
  useFlavor,
} from '@nightwire/vue'

const broadcasting = ref(true)
const gain = ref([60])
const band = ref('uplink')
const bands = [
  { value: 'uplink', label: 'Uplink' },
  { value: 'mesh', label: 'Mesh' },
  { value: 'backhaul', label: 'Backhaul' },
]
const { resolvedFlavor } = useFlavor()
const status = computed(() =>
  broadcasting.value ? `Broadcasting on ${band.value} at ${gain.value[0]}% gain` : 'Relay idle',
)
</script>

<template>
  <NwProvider>
    <div class="grid w-full max-w-sm gap-5 rounded-lg border border-line bg-panel p-5 shadow-sm">
      <div class="flex items-center justify-between gap-4">
        <p class="m-0 font-display text-lg font-semibold text-fg">Relay console</p>
        <span class="font-mono text-2xs tracking-wide text-fg-subtle uppercase">
          {{ resolvedFlavor }}
        </span>
      </div>
      <NwSwitch v-model="broadcasting" label="Broadcast" />
      <div class="grid gap-3">
        <div class="flex items-center justify-between gap-4">
          <NwLabel as="span">Signal gain</NwLabel>
          <span class="font-mono text-xs text-fg-muted">{{ gain[0] }}%</span>
        </div>
        <!-- The thumb is the focusable control, so it carries the accessible name. -->
        <NwSlider
          v-model="gain"
          :max="100"
          :step="5"
          :disabled="!broadcasting"
          :thumb-labels="['Signal gain']"
        />
      </div>
      <NwRadioGroup v-model="band" label="Band" :disabled="!broadcasting">
        <NwRadioGroupItem v-for="item in bands" :key="item.value" :value="item.value">
          {{ item.label }}
        </NwRadioGroupItem>
      </NwRadioGroup>
      <p class="m-0 font-mono text-xs text-fg-muted" role="status" data-relay-status>
        {{ status }}
      </p>
    </div>
  </NwProvider>
</template>
