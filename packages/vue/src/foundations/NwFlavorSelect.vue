<script setup lang="ts">
import { useVModel } from '@vueuse/core'
import { flavorSelectSlots } from '../theme/flavor-select.js'
import { defaultFlavor, flavorNames, flavorMeta } from '@nyxwire/palette'
import type { FlavorName } from '@nyxwire/palette'
import { useId } from 'vue'
import { useNyxwireTheme } from './context.js'
import { entry } from '../theme/shared.js'

export interface NwFlavorSelectProps {
  readonly label?: string
  readonly disabled?: boolean
  readonly modelValue?: FlavorName
}

const props = withDefaults(defineProps<NwFlavorSelectProps>(), { label: 'Flavor' })
// Declared by hand: defineModel would type the payload `FlavorName | undefined`, but the select only
// ever emits a flavor, so `@update:model-value="setFlavor"` type-checks.
const emit = defineEmits<{ 'update:modelValue': [value: FlavorName] }>()
const model = useVModel(props, 'modelValue', emit, { passive: true })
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
