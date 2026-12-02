<script setup lang="ts">
import { stepsSlots } from '../../../theme/steps.js'
import { Check } from '@lucide/vue'
withDefaults(
  defineProps<{
    readonly label?: string
    readonly items: readonly string[]
    readonly current: number
  }>(),
  { label: 'Steps' },
)
</script>
<template>
  <ol :aria-label="label" :class="stepsSlots.root">
    <li
      v-for="(item, index) in items"
      :key="index"
      :aria-current="index === current ? 'step' : undefined"
      :class="stepsSlots.item"
    >
      <span
        aria-hidden="true"
        :class="[stepsSlots.number, index === current && stepsSlots.current]"
      >
        <Check v-if="index < current" :class="stepsSlots.icon" />
        <template v-else>{{ index + 1 }}</template>
      </span>
      <span v-if="index < current" :class="stepsSlots.completed">Completed: </span>{{ item }}
    </li>
  </ol>
</template>
