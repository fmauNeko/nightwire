<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  NwListbox,
  NwListboxContent,
  NwListboxFilter,
  NwListboxGroup,
  NwListboxGroupLabel,
  NwListboxItem,
  NwProvider,
  type NwListboxProps,
} from '@nightwire/vue'

const protocols = ['TCP', 'TLS', 'QUIC', 'WebSocket'] as const
const allowed = ref<NwListboxProps['modelValue']>(['TLS'])
const query = ref('')
const matches = computed(() =>
  protocols.filter((protocol) => protocol.toLowerCase().includes(query.value.toLowerCase())),
)
const summary = computed(() =>
  Array.isArray(allowed.value) ? allowed.value.join(', ') || 'None' : String(allowed.value),
)
</script>

<template>
  <NwProvider>
    <div class="w-full max-w-sm space-y-2">
      <NwListbox v-model="allowed" multiple>
        <NwListboxFilter
          v-model="query"
          aria-label="Filter protocols"
          placeholder="Filter protocols"
        />
        <NwListboxContent aria-label="Allowed protocols">
          <NwListboxGroup>
            <NwListboxGroupLabel>Transports</NwListboxGroupLabel>
            <NwListboxItem v-for="protocol in matches" :key="protocol" :value="protocol">{{
              protocol
            }}</NwListboxItem>
          </NwListboxGroup>
        </NwListboxContent>
        <p v-if="matches.length === 0" role="status" class="text-sm text-fg-muted">
          No transports match.
        </p>
      </NwListbox>
      <p class="text-sm text-fg-muted" data-testid="allowed">Allowed: {{ summary }}</p>
    </div>
  </NwProvider>
</template>
