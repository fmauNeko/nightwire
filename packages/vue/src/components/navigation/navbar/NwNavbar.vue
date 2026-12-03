<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils/index.js'
import { navbar } from '../../../theme/navbar.js'
export interface NwNavbarProps {
  class?: HTMLAttributes['class']
  label?: string
}
const props = withDefaults(defineProps<NwNavbarProps>(), { label: 'Main navigation' })
</script>
<template>
  <nav :aria-label="label" :class="cn(navbar().root(), props.class)">
    <slot name="brand" />
    <div :class="navbar().links()"><slot /></div>
    <slot name="actions" />
  </nav>
</template>
