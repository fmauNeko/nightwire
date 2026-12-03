<script setup lang="ts">
import { Label } from 'reka-ui'
import { choiceLabel } from '../../../theme/checkbox.js'

/** Wraps a checkbox or switch with a visible label when one is given; renders the control alone otherwise. */
defineProps<{ readonly control: string; readonly label?: string | undefined }>()
</script>
<template>
  <div v-if="label" :class="choiceLabel.root">
    <slot /><Label :for="control" :class="choiceLabel.label">{{ label }}</Label>
  </div>
  <slot v-else />
</template>
