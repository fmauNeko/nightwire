<script setup lang="ts">
import { ref } from 'vue'
import { NwColorField, NwColorSwatch, NwProvider, type NwColorFieldProps } from '@nightwire/vue'

const status = ref<NwColorFieldProps['modelValue']>('#4bf677')
</script>

<template>
  <NwProvider>
    <div class="grid w-full max-w-xs gap-4">
      <div class="grid gap-2 text-sm text-fg-muted">
        <span>Status light</span>
        <div class="flex items-center gap-3">
          <NwColorSwatch :color="status" label="Status light" />
          <NwColorField v-model="status" label="Status light hex" />
        </div>
      </div>
      <div class="grid gap-2 text-sm text-fg-muted">
        <span>Status light hue</span>
        <NwColorField v-model="status" channel="hue" size="sm" label="Status light hue" />
      </div>
      <output class="font-mono text-sm text-fg-muted">{{ status }}</output>
    </div>
  </NwProvider>
</template>
