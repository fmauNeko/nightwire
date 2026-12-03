<script setup lang="ts">
import { ref } from 'vue'
import type { AcceptableValue } from 'reka-ui'
import {
  NwCombobox,
  NwComboboxAnchor,
  NwComboboxInput,
  NwComboboxTrigger,
  NwComboboxCancel,
  NwComboboxContent,
  NwComboboxItem,
  NwComboboxGroup,
  NwComboboxLabel,
  NwComboboxSeparator,
  NwComboboxEmpty,
} from '../../../src/components/selection/index.js'

const sizes = ['sm', 'md', 'lg'] as const
const endpoints = ['Arc relay', 'Circuit hub', 'Matrix node'] as const
const endpoint = ref<AcceptableValue>(null)
const cluster = ref<AcceptableValue | AcceptableValue[]>(['Arc relay'])
</script>
<template>
  <section id="selection-combobox" aria-labelledby="selection-combobox-title" class="grid gap-5">
    <h3 id="selection-combobox-title" class="font-display text-xl font-semibold">
      Endpoint search
    </h3>
    <div class="grid min-w-0 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      <div v-for="size in sizes" :key="size" class="min-w-0 space-y-2">
        <label :for="`endpoint-${size}`" class="text-sm font-medium"
          >Endpoint <span class="text-fg-subtle">{{ size }}</span></label
        >
        <NwCombobox v-model="endpoint">
          <NwComboboxAnchor
            ><NwComboboxInput
              :id="`endpoint-${size}`"
              :size="size"
              placeholder="Search endpoints" /><NwComboboxCancel
              label="Clear endpoint" /><NwComboboxTrigger label="Show endpoints"
          /></NwComboboxAnchor>
          <NwComboboxContent :aria-label="`Endpoints ${size}`">
            <NwComboboxGroup
              ><NwComboboxLabel>Reachable</NwComboboxLabel
              ><NwComboboxItem v-for="node in endpoints" :key="node" :value="node">{{
                node
              }}</NwComboboxItem></NwComboboxGroup
            >
            <NwComboboxSeparator /><NwComboboxGroup
              ><NwComboboxLabel>Offline</NwComboboxLabel
              ><NwComboboxItem value="Ice relay" disabled
                >Ice relay</NwComboboxItem
              ></NwComboboxGroup
            >
            <NwComboboxEmpty>No matching endpoints.</NwComboboxEmpty>
          </NwComboboxContent>
        </NwCombobox>
      </div>
      <div class="space-y-2">
        <label for="cluster-search" class="text-sm font-medium">Cluster (multiple)</label>
        <NwCombobox v-model="cluster" multiple>
          <NwComboboxAnchor
            ><NwComboboxInput
              id="cluster-search"
              placeholder="Add cluster nodes" /><NwComboboxCancel
              label="Clear cluster" /><NwComboboxTrigger label="Show cluster"
          /></NwComboboxAnchor>
          <NwComboboxContent aria-label="Cluster endpoints"
            ><NwComboboxItem v-for="node in endpoints" :key="node" :value="node">{{
              node
            }}</NwComboboxItem
            ><NwComboboxEmpty>No matching endpoints.</NwComboboxEmpty></NwComboboxContent
          >
        </NwCombobox>
        <p class="text-xs text-fg-muted">
          Cluster:
          {{ Array.isArray(cluster) ? cluster.join(', ') || 'None' : cluster }}
        </p>
      </div>
      <div class="space-y-2">
        <p class="text-sm font-medium">Disabled</p>
        <NwCombobox disabled
          ><NwComboboxAnchor
            ><NwComboboxInput
              aria-label="Disabled endpoint"
              placeholder="Endpoints unavailable" /><NwComboboxCancel /><NwComboboxTrigger /></NwComboboxAnchor
        ></NwCombobox>
      </div>
      <div class="space-y-2">
        <p class="text-sm font-medium">Invalid</p>
        <NwCombobox
          ><NwComboboxAnchor
            ><NwComboboxInput
              invalid
              aria-label="Invalid endpoint"
              aria-describedby="endpoint-error"
              placeholder="Search endpoints" /><NwComboboxTrigger /></NwComboboxAnchor
          ><NwComboboxContent
            ><NwComboboxItem value="Arc relay">Arc relay</NwComboboxItem></NwComboboxContent
          ></NwCombobox
        >
        <p id="endpoint-error" class="text-xs text-danger">Choose a reachable endpoint.</p>
      </div>
    </div>
  </section>
</template>
