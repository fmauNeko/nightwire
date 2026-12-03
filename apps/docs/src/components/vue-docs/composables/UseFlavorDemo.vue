<script setup lang="ts">
import { NwButton, NwProvider, useFlavor } from '@nightwire/vue'

const { flavor, resolvedFlavor, isDark, flavors, setFlavor } = useFlavor()
</script>

<template>
  <NwProvider>
    <div class="grid gap-3">
      <div class="flex flex-wrap gap-2" role="group" aria-label="Flavor">
        <NwButton
          size="sm"
          intent="primary"
          :variant="flavor === 'auto' ? 'solid' : 'outline'"
          :aria-pressed="flavor === 'auto'"
          @click="setFlavor('auto')"
        >
          Auto
        </NwButton>
        <NwButton
          v-for="item in flavors"
          :key="item.id"
          size="sm"
          intent="primary"
          :variant="flavor === item.id ? 'solid' : 'outline'"
          :aria-pressed="flavor === item.id"
          @click="setFlavor(item.id)"
        >
          {{ item.label }}
        </NwButton>
      </div>
      <output class="font-mono text-xs text-fg-muted">
        flavor: {{ flavor }} · resolvedFlavor: {{ resolvedFlavor }} · isDark: {{ isDark }}
      </output>
    </div>
  </NwProvider>
</template>
