<script setup lang="ts">
import { ref } from 'vue'
import {
  NwAutocomplete,
  NwAutocompleteAnchor,
  NwAutocompleteInput,
  NwAutocompleteTrigger,
  NwAutocompleteCancel,
  NwAutocompleteContent,
  NwAutocompleteItem,
  NwAutocompleteGroup,
  NwAutocompleteLabel,
  NwAutocompleteSeparator,
  NwAutocompleteEmpty,
} from '../../../src/components/selection/index.js'

const sizes = ['sm', 'md', 'lg'] as const
const destinations = [
  'Arc district',
  'Circuit district',
  'Flux district',
  'Steel district',
] as const
const destination = ref('')
</script>
<template>
  <section
    id="selection-autocomplete"
    aria-labelledby="selection-autocomplete-title"
    class="grid gap-5"
  >
    <h3 id="selection-autocomplete-title" class="font-display text-xl font-semibold">
      Route destination
    </h3>
    <p class="max-w-prose text-sm text-fg-muted">
      Pick a suggested district or keep a custom destination: the typed text is the model value.
    </p>
    <div class="grid min-w-0 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      <div v-for="size in sizes" :key="size" class="min-w-0 space-y-2">
        <label :for="`destination-${size}`" class="text-sm font-medium"
          >Destination <span class="text-fg-subtle">{{ size }}</span></label
        >
        <NwAutocomplete v-model="destination">
          <NwAutocompleteAnchor
            ><NwAutocompleteInput
              :id="`destination-${size}`"
              :size="size"
              placeholder="Enter destination" /><NwAutocompleteCancel
              label="Clear destination" /><NwAutocompleteTrigger label="Show destinations"
          /></NwAutocompleteAnchor>
          <NwAutocompleteContent :aria-label="`Destinations ${size}`">
            <NwAutocompleteGroup
              ><NwAutocompleteLabel>Districts</NwAutocompleteLabel
              ><NwAutocompleteItem v-for="item in destinations" :key="item" :value="item">{{
                item
              }}</NwAutocompleteItem></NwAutocompleteGroup
            >
            <NwAutocompleteSeparator /><NwAutocompleteGroup
              ><NwAutocompleteLabel>Restricted</NwAutocompleteLabel
              ><NwAutocompleteItem value="Alarm spire" disabled
                >Alarm spire</NwAutocompleteItem
              ></NwAutocompleteGroup
            >
            <NwAutocompleteEmpty
              >No suggestions. Your custom destination is kept.</NwAutocompleteEmpty
            >
          </NwAutocompleteContent>
        </NwAutocomplete>
      </div>
      <div class="space-y-2">
        <p class="text-sm font-medium">Disabled</p>
        <NwAutocomplete disabled
          ><NwAutocompleteAnchor
            ><NwAutocompleteInput
              aria-label="Disabled destination"
              placeholder="Navigation unavailable" /><NwAutocompleteCancel /><NwAutocompleteTrigger /></NwAutocompleteAnchor
        ></NwAutocomplete>
      </div>
      <div class="space-y-2">
        <p class="text-sm font-medium">Invalid</p>
        <NwAutocomplete
          ><NwAutocompleteAnchor
            ><NwAutocompleteInput
              invalid
              aria-label="Invalid destination"
              placeholder="Enter destination" /><NwAutocompleteTrigger /></NwAutocompleteAnchor
          ><NwAutocompleteContent
            ><NwAutocompleteItem value="Arc district"
              >Arc district</NwAutocompleteItem
            ></NwAutocompleteContent
          ></NwAutocomplete
        >
      </div>
      <div class="space-y-2">
        <p class="text-sm font-medium">Empty directory</p>
        <NwAutocomplete
          ><NwAutocompleteAnchor
            ><NwAutocompleteInput
              aria-label="Empty directory"
              placeholder="Search cached destinations" /><NwAutocompleteTrigger /></NwAutocompleteAnchor
          ><NwAutocompleteContent aria-label="Cached destinations"
            ><NwAutocompleteEmpty
              >No cached destinations available.</NwAutocompleteEmpty
            ></NwAutocompleteContent
          ></NwAutocomplete
        >
      </div>
    </div>
  </section>
</template>
