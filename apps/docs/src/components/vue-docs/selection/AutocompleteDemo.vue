<script setup lang="ts">
import { ref } from 'vue'
import {
  NwAutocomplete,
  NwAutocompleteAnchor,
  NwAutocompleteCancel,
  NwAutocompleteContent,
  NwAutocompleteEmpty,
  NwAutocompleteGroup,
  NwAutocompleteInput,
  NwAutocompleteItem,
  NwAutocompleteLabel,
  NwAutocompleteTrigger,
  NwProvider,
} from '@nightwire/vue'

const districts = ['Arc district', 'Circuit district', 'Flux district'] as const
const destination = ref('')
</script>

<template>
  <NwProvider>
    <div class="w-full max-w-sm space-y-2">
      <NwAutocomplete v-model="destination">
        <NwAutocompleteAnchor>
          <NwAutocompleteInput aria-label="Route destination" placeholder="Enter a destination" />
          <NwAutocompleteCancel label="Clear destination" />
          <NwAutocompleteTrigger label="Show destinations" />
        </NwAutocompleteAnchor>
        <NwAutocompleteContent aria-label="Destinations">
          <NwAutocompleteGroup>
            <NwAutocompleteLabel>Districts</NwAutocompleteLabel>
            <NwAutocompleteItem v-for="item in districts" :key="item" :value="item">{{
              item
            }}</NwAutocompleteItem>
          </NwAutocompleteGroup>
          <NwAutocompleteEmpty>No suggestions. Your typed destination is kept.</NwAutocompleteEmpty>
        </NwAutocompleteContent>
      </NwAutocomplete>
      <p class="text-sm text-fg-muted" role="status">Destination: {{ destination || 'Not set' }}</p>
    </div>
  </NwProvider>
</template>
