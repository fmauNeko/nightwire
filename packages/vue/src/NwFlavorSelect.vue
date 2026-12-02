<script setup lang="ts">
import { defaultFlavor, flavorNames, flavorMeta } from '@nightwire/palette'
import type { FlavorName } from '@nightwire/palette'
import { useId } from 'vue'
import { useNightwireTheme } from './context.js'
import { entry } from './theme.js'

withDefaults(defineProps<{ readonly label?: string; readonly disabled?: boolean }>(), {
  label: 'Flavor',
})
const model = defineModel<FlavorName>()
const theme = useNightwireTheme()
const id = useId()
function choose(event: Event) {
  const { target } = event
  if (!(target instanceof HTMLSelectElement)) return
  const name = flavorNames.find((name) => name === target.value)
  if (name) model.value = name
}
</script>

<template>
  <div class="grid gap-1">
    <label :for="id" class="text-sm font-semibold">{{ label }}</label>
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
