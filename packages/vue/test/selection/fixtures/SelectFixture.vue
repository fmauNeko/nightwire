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

const props = defineProps<{
  readonly disabled?: boolean
  readonly invalid?: boolean
  readonly position?: 'popper' | 'item-aligned'
}>()
const value = ref<AcceptableValue>('arc')
</script>
<template>
  <main>
    <form aria-label="Route">
      <NwSelect v-model="value" name="zone" :disabled="props.disabled">
        <NwSelectTrigger aria-label="Routing zone" :invalid="props.invalid"
          ><NwSelectValue placeholder="Choose a zone"
        /></NwSelectTrigger>
        <NwSelectContent :position="props.position" aria-label="Zones">
          <NwSelectGroup
            ><NwSelectLabel>Core zones</NwSelectLabel>
            <NwSelectItem value="arc">Arc</NwSelectItem>
            <NwSelectItem value="locked" disabled>Flare gate</NwSelectItem>
            <NwSelectItem value="circuit">Circuit</NwSelectItem>
          </NwSelectGroup>
          <NwSelectSeparator />
          <NwSelectItem value="ice">Ice</NwSelectItem>
        </NwSelectContent>
      </NwSelect>
      <output aria-label="Selected zone">{{ value }}</output>
    </form>
  </main>
</template>
