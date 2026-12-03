<script setup lang="ts">
import { Shield } from '@lucide/vue'
import { computed, ref } from 'vue'
import { NwButton, NwHudPanel, NwNeonText, NwProvider, NwStatBar } from '@nightwire/vue'
const shield = ref(80)
const critical = computed(() => shield.value <= 20)
</script>

<template>
  <NwProvider>
    <NwHudPanel
      title="Core telemetry"
      title-as="p"
      :status="critical ? 'Alarm' : 'Nominal'"
      :alarm="critical"
      :intent="critical ? 'danger' : 'primary'"
      scanlines
      class="w-full max-w-md"
    >
      <template #actions>
        <NwButton size="xs" variant="ghost" intent="neutral" @click="shield = 80">Reset</NwButton>
      </template>
      <div class="flex flex-col gap-4">
        <NwNeonText :intent="critical ? 'danger' : 'success'" glitch class="font-display text-lg">{{
          critical ? 'Shield failing' : 'Core online'
        }}</NwNeonText>
        <NwStatBar
          label="Shield"
          :value="shield"
          :intent="critical ? 'danger' : 'tertiary'"
          :critical="critical"
          glow
          :value-text="`${shield} percent shield`"
          data-demo-result
          ><template #icon><Shield class="size-3.5" aria-hidden="true" /></template
        ></NwStatBar>
        <NwStatBar label="Power" :value="64" intent="warning" :segments="20" size="sm" />
        <NwStatBar label="Signal" :value="92" intent="secondary" size="lg" hide-value />
      </div>
      <template #footer>
        <NwButton
          size="sm"
          intent="danger"
          variant="soft"
          :disabled="shield === 0"
          @click="shield = Math.max(0, shield - 30)"
          >Take a hit</NwButton
        >
        <NwNeonText wire glow="halo" class="ms-auto font-mono text-xs">NIGHTWIRE</NwNeonText>
      </template>
    </NwHudPanel>
  </NwProvider>
</template>
