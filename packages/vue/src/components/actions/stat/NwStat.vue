<script setup lang="ts">
import { statSlots } from '../../../theme/stat.js'
defineProps<{ readonly label: string; readonly value: string | number; readonly detail?: string }>()
</script>
<template>
  <dl :class="statSlots.root">
    <dt :class="statSlots.label">{{ label }}</dt>
    <dd :class="statSlots.value">{{ value }}</dd>
    <dd v-if="detail" :class="statSlots.detail">{{ detail }}</dd>
  </dl>
</template>
