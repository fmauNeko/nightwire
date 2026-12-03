<script setup lang="ts">
import { ref } from 'vue'
import { NwColorArea, NwColorSwatch, NwProvider, type NwColorAreaProps } from '@nightwire/vue'

const beacon = ref<NwColorAreaProps['modelValue']>('#d071ff')
</script>

<template>
  <NwProvider>
    <div class="grid w-full max-w-sm gap-3">
      <NwColorArea
        v-model="beacon"
        color-space="hsb"
        x-channel="saturation"
        y-channel="brightness"
        aria-label="Beacon saturation and brightness"
      />
      <div class="flex items-center gap-3 text-sm text-fg-muted">
        <NwColorSwatch :color="beacon" label="Beacon color" />
        <output class="font-mono">{{ beacon }}</output>
      </div>
    </div>
  </NwProvider>
</template>
