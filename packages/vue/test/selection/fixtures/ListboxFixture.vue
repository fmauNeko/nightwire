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

const props = defineProps<{
  readonly multiple?: boolean
  readonly filter?: boolean
  readonly disabled?: boolean
}>()
const value = ref<AcceptableValue | AcceptableValue[]>(props.multiple ? [] : null)
const search = ref('')
const protocols = ['TCP', 'TLS', 'QUIC']
const filtered = computed(() =>
  protocols.filter((protocol) => protocol.toLowerCase().includes(search.value.toLowerCase())),
)
</script>
<template>
  <main>
    <NwListbox v-model="value" :multiple="props.multiple" :disabled="props.disabled">
      <NwListboxFilter v-if="props.filter" v-model="search" aria-label="Filter protocols" />
      <NwListboxContent aria-label="Connection protocols">
        <NwListboxGroup
          ><NwListboxGroupLabel>Transports</NwListboxGroupLabel>
          <NwListboxItem
            v-for="protocol in filtered"
            :key="protocol"
            :value="protocol"
            :disabled="protocol === 'QUIC'"
            >{{ protocol }}</NwListboxItem
          >
        </NwListboxGroup>
      </NwListboxContent>
    </NwListbox>
    <output aria-label="Selected protocols">{{ JSON.stringify(value) }}</output>
  </main>
</template>
