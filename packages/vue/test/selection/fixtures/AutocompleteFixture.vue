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

const props = defineProps<{ readonly disabled?: boolean }>()
const value = ref('')
</script>
<template>
  <main>
    <NwAutocomplete v-model="value" :disabled="props.disabled">
      <NwAutocompleteAnchor
        ><NwAutocompleteInput
          aria-label="Destination" /><NwAutocompleteCancel /><NwAutocompleteTrigger
      /></NwAutocompleteAnchor>
      <NwAutocompleteContent aria-label="Destinations">
        <NwAutocompleteGroup
          ><NwAutocompleteLabel>Zones</NwAutocompleteLabel>
          <NwAutocompleteItem value="Arc district">Arc district</NwAutocompleteItem>
          <NwAutocompleteItem value="Circuit district">Circuit district</NwAutocompleteItem>
        </NwAutocompleteGroup>
        <NwAutocompleteSeparator />
        <NwAutocompleteItem value="Flare tower" disabled>Flare tower</NwAutocompleteItem>
        <NwAutocompleteEmpty>No destinations found</NwAutocompleteEmpty>
      </NwAutocompleteContent>
    </NwAutocomplete>
    <output aria-label="Destination text">{{ value }}</output>
  </main>
</template>
