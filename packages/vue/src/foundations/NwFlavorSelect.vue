<script setup lang="ts">
import { flavorSelectSlots } from '../theme/flavor-select.js'
import { defaultFlavor, flavorNames, flavorMeta } from '@nyxwire/palette'
import type { FlavorName } from '@nyxwire/palette'
import { useId } from 'vue'
import { useNyxwireTheme } from './context.js'
import { entry } from '../theme/shared.js'

export interface NwFlavorSelectProps {
  readonly label?: string
  readonly disabled?: boolean
}

withDefaults(defineProps<NwFlavorSelectProps>(), { label: 'Flavor' })
const model = defineModel<FlavorName>()
const theme = useNyxwireTheme()
const id = useId()
function choose(event: Event) {
  const { target } = event
  if (!(target instanceof HTMLSelectElement)) return
  const name = flavorNames.find((name) => name === target.value)
  if (name) model.value = name
}
</script>

<template>
  <div :class="flavorSelectSlots.root">
    <label :for="id" :class="flavorSelectSlots.label">{{ label }}</label>
    <select
      :id="id"
      :value="model ?? theme.flavor ?? defaultFlavor"
      :disabled="disabled"
      :class="entry()"
      @change="choose"
    >
      <option v-for="name in flavorNames" :key="name" :value="name">
        {{ flavorMeta[name].label }}
      </option>
    </select>
  </div>
</template>
