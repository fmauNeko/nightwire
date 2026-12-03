<script setup lang="ts">
import { computed, ref } from 'vue'
import { flavors } from '@nightwire/palette'
import { NwColorSwatchPicker, NwColorSwatchPickerItem, NwProvider } from '@nightwire/vue'

const { colors } = flavors.nocturne
const presets = (['indigo', 'synth', 'ice', 'matrix', 'volt', 'alarm'] as const).map((name) => ({
  value: colors[name].hex,
  label: colors[name].label,
}))
const team = ref(presets[2]?.value)
const teamLabel = computed(() => presets.find((preset) => preset.value === team.value)?.label)
</script>

<template>
  <NwProvider>
    <div class="grid w-full max-w-xs gap-3">
      <NwColorSwatchPicker v-model="team" aria-label="Team color">
        <NwColorSwatchPickerItem
          v-for="preset in presets"
          :key="preset.value"
          :value="preset.value"
          :label="preset.label"
        />
      </NwColorSwatchPicker>
      <output class="font-mono text-sm text-fg-muted">{{ teamLabel }} {{ team }}</output>
    </div>
  </NwProvider>
</template>
