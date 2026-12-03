<script setup lang="ts">
import { ref } from 'vue'
import {
  NwAlert,
  NwAlertDescription,
  NwAlertTitle,
  NwAspectRatio,
  NwButton,
  NwCard,
  NwCardContent,
  NwCardDescription,
  NwCardFooter,
  NwCardHeader,
  NwCardTitle,
  NwHudPanel,
  NwNeonText,
  NwSeparator,
  NwStatBar,
} from '../../../src/index.js'

const notice = ref(true)
const selected = ref(false)
</script>
<template>
  <div class="grid gap-4">
    <h3 class="font-display text-xl font-semibold">Surfaces</h3>
    <div class="grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-4">
      <NwCard>
        <NwCardHeader>
          <NwCardTitle>Endpoint</NwCardTitle>
          <NwCardDescription>Inbound traffic routes through Arc.</NwCardDescription>
        </NwCardHeader>
        <NwCardContent>42 requests per second, 7 ms median.</NwCardContent>
        <NwCardFooter><NwButton size="sm" variant="soft">Inspect</NwButton></NwCardFooter>
      </NwCard>
      <NwCard cut wire variant="glass">
        <NwCardHeader><NwCardTitle>Cut and wire</NwCardTitle></NwCardHeader>
        <NwCardContent>Glass fill behind a wire gradient edge.</NwCardContent>
      </NwCard>
      <NwCard
        as="button"
        type="button"
        variant="interactive"
        :selected="selected"
        :aria-pressed="selected"
        class="text-start"
        @click="selected = !selected"
      >
        <NwCardHeader><NwCardTitle as="span">Selectable</NwCardTitle></NwCardHeader>
        <NwCardContent>{{ selected ? 'Selected' : 'Select this route' }}</NwCardContent>
      </NwCard>
    </div>
    <div class="grid grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))] gap-4">
      <NwHudPanel title="Relay" status="Online" intent="success" scanlines>
        <div class="grid gap-2">
          <NwStatBar label="Shield" :value="72" intent="info" glow />
          <NwStatBar label="Hull" :value="18" intent="danger" critical :segments="8" />
        </div>
        <template #actions><NwButton size="xs" variant="ghost">Refresh</NwButton></template>
        <template #footer>Synced 2 s ago</template>
      </NwHudPanel>
      <NwHudPanel title="Core" status="Overload" intent="warning" alarm wire glow="sm">
        Thermal limits exceeded on two nodes.
      </NwHudPanel>
    </div>
    <div class="grid gap-3">
      <NwAlert v-if="notice" intent="info" dismissible @dismiss="notice = false">
        <NwAlertTitle>Maintenance window</NwAlertTitle>
        <NwAlertDescription>Routes switch to Circuit tonight at 02:00.</NwAlertDescription>
      </NwAlert>
      <NwAlert title="Endpoint not responding" intent="danger" variant="solid"
        >Check the address and try again.</NwAlert
      >
      <NwAlert intent="success" variant="outline" cut>Backup finished.</NwAlert>
    </div>
    <div class="flex flex-wrap items-baseline gap-6">
      <NwNeonText as="p" class="text-3xl font-bold">ONLINE</NwNeonText>
      <NwNeonText as="p" intent="danger" glow="halo" class="text-3xl font-bold">ALERT</NwNeonText>
      <NwNeonText as="p" wire glitch class="text-3xl font-bold">NIGHTWIRE</NwNeonText>
    </div>
    <NwSeparator label="Media" wire />
    <NwAspectRatio :ratio="16 / 9" cut class="max-w-md grid-bg">
      <div class="grid size-full place-items-center font-mono text-sm text-fg-muted">16:9 feed</div>
    </NwAspectRatio>
  </div>
</template>
