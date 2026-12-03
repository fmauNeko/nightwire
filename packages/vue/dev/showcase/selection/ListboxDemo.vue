<script setup lang="ts">
import { computed, ref } from 'vue'
import type { AcceptableValue } from 'reka-ui'
import {
  NwListbox,
  NwListboxContent,
  NwListboxItem,
  NwListboxGroup,
  NwListboxGroupLabel,
  NwListboxFilter,
} from '../../../src/components/selection/index.js'

const protocols = ['TCP', 'TLS', 'QUIC', 'WebSocket'] as const
const enabled = ref<AcceptableValue | AcceptableValue[]>(['TCP'])
const filter = ref('')
const filteredProtocols = computed(() =>
  protocols.filter((protocol) => protocol.toLowerCase().includes(filter.value.toLowerCase())),
)
</script>
<template>
  <section id="selection-listbox" aria-labelledby="selection-listbox-title" class="grid gap-5">
    <h3 id="selection-listbox-title" class="font-display text-xl font-semibold">
      Connection protocols
    </h3>
    <div class="grid min-w-0 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      <div class="min-w-0 space-y-2">
        <p class="text-sm font-medium">Allowed protocols (multiple)</p>
        <NwListbox v-model="enabled" multiple>
          <NwListboxFilter
            v-model="filter"
            aria-label="Filter protocols"
            placeholder="Filter protocols"
          />
          <NwListboxContent aria-label="Connection protocols">
            <NwListboxGroup
              ><NwListboxGroupLabel>Transports</NwListboxGroupLabel
              ><NwListboxItem
                v-for="protocol in filteredProtocols"
                :key="protocol"
                :value="protocol"
                >{{ protocol }}</NwListboxItem
              ></NwListboxGroup
            >
            <NwListboxItem value="QUIC" disabled>QUIC (experimental)</NwListboxItem>
          </NwListboxContent>
          <p v-if="filteredProtocols.length === 0" role="status" class="text-sm text-fg-muted">
            No transports match.
          </p>
        </NwListbox>
        <p class="text-xs text-fg-muted">
          Allowed:
          {{ Array.isArray(enabled) ? enabled.join(', ') || 'None' : enabled }}
        </p>
      </div>
      <div v-for="size in ['sm', 'lg'] as const" :key="size" class="min-w-0 space-y-2">
        <p class="text-sm font-medium">Transport (single, {{ size }} filter)</p>
        <NwListbox default-value="TCP">
          <NwListboxFilter
            :size="size"
            :aria-label="`Transport filter ${size}`"
            placeholder="Jump to a transport"
          />
          <NwListboxContent :aria-label="`Transports ${size}`"
            ><NwListboxGroup
              ><NwListboxGroupLabel>Transports</NwListboxGroupLabel
              ><NwListboxItem value="TCP">TCP</NwListboxItem>
              <NwListboxItem value="TLS">TLS</NwListboxItem></NwListboxGroup
            ></NwListboxContent
          >
        </NwListbox>
      </div>
      <div class="min-w-0 space-y-2">
        <p class="text-sm font-medium">Disabled policy</p>
        <NwListbox disabled
          ><NwListboxFilter
            aria-label="Disabled transport filter"
            placeholder="Policy locked"
          /><NwListboxContent aria-label="Locked transports"
            ><NwListboxItem value="TLS">TLS</NwListboxItem></NwListboxContent
          ></NwListbox
        >
      </div>
      <div class="min-w-0 space-y-2">
        <p class="text-sm font-medium">Invalid policy</p>
        <NwListbox
          ><NwListboxFilter
            invalid
            aria-label="Invalid transport filter"
            placeholder="Pick a supported transport"
          /><NwListboxContent aria-label="Supported transports"
            ><NwListboxItem value="WebSocket">WebSocket</NwListboxItem></NwListboxContent
          ></NwListbox
        >
      </div>
    </div>
  </section>
</template>
