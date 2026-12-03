<script setup lang="ts">
import { useId } from 'vue'
import { NwInput, NwInputGroup, NwInputGroupAddon, NwLabel, NwProvider } from '@nightwire/vue'
const endpointId = useId()
const quotaId = useId()
</script>

<template>
  <NwProvider>
    <div class="grid w-full max-w-sm gap-4">
      <div class="space-y-2">
        <NwLabel :for="endpointId">Relay endpoint</NwLabel>
        <NwInputGroup>
          <NwInputGroupAddon>https://</NwInputGroupAddon>
          <NwInput :id="endpointId" default-value="relay.nightwire.dev" autocomplete="off" />
          <NwInputGroupAddon>:443</NwInputGroupAddon>
        </NwInputGroup>
      </div>
      <div class="space-y-2">
        <NwLabel :for="quotaId">Monthly quota</NwLabel>
        <NwInputGroup size="sm">
          <NwInput :id="quotaId" default-value="250" inputmode="numeric" />
          <template #end>GB</template>
        </NwInputGroup>
      </div>
    </div>
  </NwProvider>
</template>
