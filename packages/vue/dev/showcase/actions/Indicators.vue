<script setup lang="ts">
import { ref } from 'vue'
import {
  NwAvatar,
  NwAvatarFallback,
  NwAvatarGroup,
  NwBadge,
  NwChip,
  NwMeter,
  NwProgress,
  NwRating,
  NwSeparator,
  NwSkeleton,
  NwSpinner,
  NwStat,
} from '../../../src/index.js'

const rating = ref(3)
const attached = ref(true)
</script>
<template>
  <div class="grid gap-4">
    <h3 class="font-display text-xl font-semibold">Indicators</h3>
    <div class="flex flex-wrap items-center gap-3">
      <NwBadge intent="success" dot>Connected</NwBadge>
      <NwBadge intent="warning" variant="outline">Degraded</NwBadge>
      <NwBadge intent="danger" variant="solid">Down</NwBadge>
      <NwBadge accent="synth">Synth</NwBadge>
      <NwBadge accent="ice" size="lg">Ice</NwBadge>
      <NwChip
        v-if="attached"
        intent="info"
        remove-label="Remove Arc filter"
        @remove="attached = false"
        >Arc filter</NwChip
      >
    </div>
    <div class="flex flex-wrap items-center gap-4">
      <NwAvatar name="Ari Chen" status="online" />
      <NwAvatar name="Bo Lind" status="busy" square size="lg" />
      <NwAvatarGroup label="On call" :max="3" size="sm">
        <NwAvatar v-for="name in ['AC', 'BL', 'CK', 'DM', 'EV']" :key="name"
          ><NwAvatarFallback>{{ name }}</NwAvatarFallback></NwAvatar
        >
      </NwAvatarGroup>
      <NwSeparator orientation="vertical" class="h-8" />
      <NwRating v-model="rating" label="Route quality" />
      <NwRating :model-value="4.5" readonly label="Average" size="sm" />
    </div>
    <div class="grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-4">
      <div class="grid gap-3">
        <NwProgress label="Export progress" :model-value="62" glow />
        <NwProgress label="Upload" :model-value="90" intent="success" size="sm" />
        <NwProgress label="Waiting for export size" :model-value="null" />
      </div>
      <div class="grid gap-2">
        <span class="text-sm font-semibold">Storage use</span>
        <NwMeter label="Storage use" :value="72" :low="55" :high="85" :optimum="25" />
        <NwStat label="Round-trip time" :value="7" detail="Milliseconds for the Arc endpoint" />
      </div>
      <div class="grid gap-3" aria-busy="true">
        <div class="flex items-center gap-3">
          <NwSpinner label="Loading endpoint status" />
          <NwSpinner intent="secondary" size="lg" label="Syncing" />
        </div>
        <div class="flex items-center gap-3">
          <NwSkeleton shape="circle" />
          <NwSkeleton shape="text" />
        </div>
        <NwSkeleton shape="rect" class="max-w-48" />
      </div>
    </div>
  </div>
</template>
