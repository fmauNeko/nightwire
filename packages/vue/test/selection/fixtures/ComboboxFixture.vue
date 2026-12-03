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

const props = defineProps<{
  readonly multiple?: boolean
  readonly disabled?: boolean
}>()
const value = ref<AcceptableValue | AcceptableValue[]>(props.multiple ? [] : null)
</script>
<template>
  <main>
    <NwCombobox v-model="value" :multiple="props.multiple" :disabled="props.disabled">
      <NwComboboxAnchor>
        <NwComboboxInput aria-label="Endpoint search" />
        <NwComboboxCancel />
        <NwComboboxTrigger />
      </NwComboboxAnchor>
      <NwComboboxContent aria-label="Endpoints">
        <NwComboboxGroup
          ><NwComboboxLabel>Reachable</NwComboboxLabel>
          <NwComboboxItem value="Arc relay">Arc relay</NwComboboxItem>
          <NwComboboxItem value="Ice relay" disabled>Ice relay</NwComboboxItem>
        </NwComboboxGroup>
        <NwComboboxSeparator />
        <NwComboboxItem value="Circuit hub">Circuit hub</NwComboboxItem>
        <NwComboboxEmpty>No endpoints found</NwComboboxEmpty>
      </NwComboboxContent>
    </NwCombobox>
    <output aria-label="Selected endpoints">{{ JSON.stringify(value) }}</output>
  </main>
</template>
