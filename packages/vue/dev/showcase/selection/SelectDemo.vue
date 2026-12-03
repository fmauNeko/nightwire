<script setup lang="ts">
import { ref } from 'vue'
import type { AcceptableValue } from 'reka-ui'
import {
  NwSelect,
  NwSelectTrigger,
  NwSelectValue,
  NwSelectContent,
  NwSelectItem,
  NwSelectGroup,
  NwSelectLabel,
  NwSelectSeparator,
} from '../../../src/components/selection/index.js'
import { zone, zones } from '../routing.js'

const sizes = ['sm', 'md', 'lg'] as const
const extras = ['flux', 'steel', 'alarm'] as const
const district = ref<AcceptableValue>(zone.value)
</script>
<template>
  <section id="selection-select" aria-labelledby="selection-select-title" class="grid gap-5">
    <h3 id="selection-select-title" class="font-display text-xl font-semibold">Routing zone</h3>
    <div class="grid min-w-0 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      <div v-for="size in sizes" :key="size" class="min-w-0 space-y-2">
        <label :for="`zone-${size}`" class="text-sm font-medium"
          >Zone <span class="text-fg-subtle">{{ size }}</span></label
        >
        <NwSelect v-model="district">
          <NwSelectTrigger :id="`zone-${size}`" :size="size"
            ><NwSelectValue placeholder="Choose a zone"
          /></NwSelectTrigger>
          <NwSelectContent
            :position="size === 'lg' ? 'item-aligned' : 'popper'"
            :aria-label="`Routing zones ${size}`"
          >
            <NwSelectGroup
              ><NwSelectLabel>Reachable</NwSelectLabel>
              <NwSelectItem v-for="item in zones" :key="item.value" :value="item.value">{{
                item.label
              }}</NwSelectItem>
              <NwSelectItem value="flare" disabled>Flare (locked)</NwSelectItem>
            </NwSelectGroup>
            <NwSelectSeparator />
            <NwSelectGroup
              ><NwSelectLabel>Peripheral</NwSelectLabel>
              <NwSelectItem v-for="item in extras" :key="item" :value="item">{{
                item
              }}</NwSelectItem></NwSelectGroup
            >
          </NwSelectContent>
        </NwSelect>
      </div>
      <div class="space-y-2">
        <p class="text-sm font-medium">Unavailable</p>
        <NwSelect disabled default-value="arc"
          ><NwSelectTrigger aria-label="Unavailable zone"><NwSelectValue /></NwSelectTrigger>
          <NwSelectContent><NwSelectItem value="arc">Arc</NwSelectItem></NwSelectContent>
        </NwSelect>
      </div>
      <div class="space-y-2">
        <p class="text-sm font-medium">Required</p>
        <NwSelect
          ><NwSelectTrigger invalid aria-label="Required zone" aria-describedby="zone-error"
            ><NwSelectValue placeholder="Choose a zone" /></NwSelectTrigger
          ><NwSelectContent><NwSelectItem value="arc">Arc</NwSelectItem></NwSelectContent>
        </NwSelect>
        <p id="zone-error" class="text-xs text-danger">Pick a routing zone before deploying.</p>
      </div>
      <div class="space-y-2">
        <p class="text-sm font-medium">Loading zones</p>
        <NwSelect disabled
          ><NwSelectTrigger aria-label="Loading zones" aria-busy="true"
            ><NwSelectValue placeholder="Fetching zones..." /></NwSelectTrigger
        ></NwSelect>
      </div>
    </div>
    <p class="text-sm text-fg-muted">
      Active zone: {{ district }}. Large uses item-aligned positioning; small and medium use popper
      positioning.
    </p>
  </section>
</template>
