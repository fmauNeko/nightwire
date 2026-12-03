<script setup lang="ts">
/*
 * Island: network status as a HUD panel. The region tabs swap one data set under a single tab
 * panel, so the same nw-meter elements stay mounted and their fills travel between regions.
 */
import { computed, ref, useId } from 'vue'
import {
  NwHudPanel,
  NwProvider,
  NwTabs,
  NwTabsContent,
  NwTabsList,
  NwTabsTrigger,
} from '@nightwire/vue'

interface Gauge {
  readonly key: 'relays' | 'latency' | 'loss'
  readonly label: string
  readonly display: string
  readonly value: number
  readonly max: number
  /** Spoken value: the number with its unit and its budget. */
  readonly text: string
  readonly tone: 'primary' | 'warning'
}

interface Region {
  readonly id: string
  readonly label: string
  readonly status: string
  readonly intent: 'success' | 'warning'
  readonly gauges: readonly Gauge[]
  readonly facts: readonly { readonly term: string; readonly detail: string }[]
}

const euWest: Region = {
  id: 'eu-west',
  label: 'EU West',
  status: 'Operational',
  intent: 'success',
  gauges: [
    {
      key: 'relays',
      label: 'Relays online',
      display: '14 / 16',
      value: 14,
      max: 16,
      text: '14 of 16 relays',
      tone: 'primary',
    },
    {
      key: 'latency',
      label: 'p95 latency',
      display: '38 ms',
      value: 38,
      max: 80,
      text: '38 milliseconds of an 80 millisecond budget',
      tone: 'primary',
    },
    {
      key: 'loss',
      label: 'Packet loss',
      display: '0.02%',
      value: 0.02,
      max: 0.5,
      text: '0.02 percent of a 0.5 percent budget',
      tone: 'primary',
    },
  ],
  facts: [
    { term: 'Routes', detail: '128' },
    { term: 'Egress', detail: '4.2 Gbps' },
    { term: 'Failover', detail: 'Armed' },
  ],
}

const usEast: Region = {
  id: 'us-east',
  label: 'US East',
  status: 'Degraded',
  intent: 'warning',
  gauges: [
    {
      key: 'relays',
      label: 'Relays online',
      display: '11 / 12',
      value: 11,
      max: 12,
      text: '11 of 12 relays',
      tone: 'primary',
    },
    {
      key: 'latency',
      label: 'p95 latency',
      display: '71 ms',
      value: 71,
      max: 80,
      text: '71 milliseconds of an 80 millisecond budget',
      tone: 'warning',
    },
    {
      key: 'loss',
      label: 'Packet loss',
      display: '0.31%',
      value: 0.31,
      max: 0.5,
      text: '0.31 percent of a 0.5 percent budget',
      tone: 'warning',
    },
  ],
  facts: [
    { term: 'Routes', detail: '96' },
    { term: 'Egress', detail: '3.1 Gbps' },
    { term: 'Failover', detail: 'In use' },
  ],
}

const apSouth: Region = {
  id: 'ap-south',
  label: 'AP South',
  status: 'Operational',
  intent: 'success',
  gauges: [
    {
      key: 'relays',
      label: 'Relays online',
      display: '8 / 8',
      value: 8,
      max: 8,
      text: '8 of 8 relays',
      tone: 'primary',
    },
    {
      key: 'latency',
      label: 'p95 latency',
      display: '52 ms',
      value: 52,
      max: 80,
      text: '52 milliseconds of an 80 millisecond budget',
      tone: 'primary',
    },
    {
      key: 'loss',
      label: 'Packet loss',
      display: '0.04%',
      value: 0.04,
      max: 0.5,
      text: '0.04 percent of a 0.5 percent budget',
      tone: 'primary',
    },
  ],
  facts: [
    { term: 'Routes', detail: '61' },
    { term: 'Egress', detail: '1.7 Gbps' },
    { term: 'Failover', detail: 'Armed' },
  ],
}

const regions: readonly Region[] = [euWest, usEast, apSouth]
const regionId = ref(euWest.id)
const region = computed(() => regions.find((item) => item.id === regionId.value) ?? euWest)
const uid = useId()
</script>

<template>
  <NwProvider>
    <NwTabs v-model="regionId" variant="segment" size="sm" stretch>
      <NwHudPanel
        title="Network status"
        title-as="h2"
        :status="region.status"
        :intent="region.intent"
        :alarm="region.intent === 'warning'"
        wire
        scanlines
        class="wire-glow"
        data-status-panel
      >
        <div class="grid gap-5">
          <NwTabsList aria-label="Region" class="[--_ink:var(--nw-primary)]">
            <NwTabsTrigger v-for="item in regions" :key="item.id" :value="item.id">
              {{ item.label }}
            </NwTabsTrigger>
          </NwTabsList>
          <NwTabsContent :value="region.id" class="grid gap-5">
            <div v-for="gauge in region.gauges" :key="gauge.key">
              <div class="nw-meter-row">
                <span :id="`${uid}-${gauge.key}`">{{ gauge.label }}</span>
                <span class="nw-meter-value" :data-gauge="gauge.key">{{ gauge.display }}</span>
              </div>
              <div
                class="nw-meter nw-meter-segmented"
                :class="`nw-meter-${gauge.tone}`"
                role="meter"
                :aria-labelledby="`${uid}-${gauge.key}`"
                aria-valuemin="0"
                :aria-valuemax="gauge.max"
                :aria-valuenow="gauge.value"
                :aria-valuetext="gauge.text"
                :style="{ '--nw-meter': gauge.value / gauge.max }"
              >
                <div class="nw-meter-fill" />
              </div>
            </div>
            <dl class="nw-dl border-t border-line pt-4">
              <template v-for="fact in region.facts" :key="fact.term">
                <dt>{{ fact.term }}</dt>
                <dd>{{ fact.detail }}</dd>
              </template>
            </dl>
          </NwTabsContent>
        </div>
        <template #footer>Sample data. Patchbay is a fictional product.</template>
      </NwHudPanel>
    </NwTabs>
  </NwProvider>
</template>
