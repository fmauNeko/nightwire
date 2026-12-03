<script setup lang="ts">
import { ref } from 'vue'
import { NwColorSlider, NwColorSwatch, NwProvider, type NwColorSliderProps } from '@nightwire/vue'

const trace = ref<NwColorSliderProps['modelValue']>('#5eddfecc')
const channels = [
  { channel: 'hue', label: 'Hue' },
  { channel: 'saturation', label: 'Saturation' },
  { channel: 'lightness', label: 'Lightness' },
  { channel: 'alpha', label: 'Opacity' },
] as const
</script>

<template>
  <NwProvider>
    <div class="grid w-full max-w-sm gap-2">
      <div class="flex items-center gap-3 text-sm text-fg-muted">
        <NwColorSwatch :color="trace" size="lg" label="Trace color" />
        <output class="font-mono">{{ trace }}</output>
      </div>
      <div v-for="item in channels" :key="item.channel" class="grid gap-1 text-xs text-fg-muted">
        <span>{{ item.label }}</span>
        <NwColorSlider v-model="trace" :channel="item.channel" :label="`Trace ${item.label}`" />
      </div>
    </div>
  </NwProvider>
</template>
