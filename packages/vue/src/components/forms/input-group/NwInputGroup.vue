<script setup lang="ts">
import { inputGroupSlots } from '../../../theme/input-group.js'
</script>

<template>
  <div :class="inputGroupSlots.root">
    <span v-if="$slots.start" :class="inputGroupSlots.start"><slot name="start" /></span>
    <div :class="inputGroupSlots.body"><slot /></div>
    <span v-if="$slots.end" :class="inputGroupSlots.end"><slot name="end" /></span>
  </div>
</template>
