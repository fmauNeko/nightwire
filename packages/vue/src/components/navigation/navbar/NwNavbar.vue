<script setup lang="ts">
import { navbarSlots } from '../../../theme/navbar.js'
withDefaults(defineProps<{ readonly label?: string }>(), { label: 'Main navigation' })
</script>
<template>
  <nav :aria-label="label" :class="navbarSlots.root">
    <slot name="brand" />
    <div :class="navbarSlots.links"><slot /></div>
    <slot name="actions" />
  </nav>
</template>
