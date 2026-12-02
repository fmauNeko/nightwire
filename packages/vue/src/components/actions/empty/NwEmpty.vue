<script setup lang="ts">
import { emptySlots } from '../../../theme/empty.js'
defineProps<{ readonly title: string; readonly description?: string }>()
</script>
<template>
  <div :class="emptySlots.root">
    <strong :class="emptySlots.title">{{ title }}</strong>
    <p v-if="description" :class="emptySlots.description">{{ description }}</p>
    <slot />
  </div>
</template>
