<script setup lang="ts">
import { tv } from 'tailwind-variants'
defineProps<{ readonly shape?: 'line' | 'circle' | 'block' }>()
const skeleton = tv({
  base: 'block bg-panel-active motion-safe:animate-pulse',
  variants: {
    shape: {
      line: 'h-4 w-full rounded-sm',
      circle: 'size-10 rounded-full',
      block: 'h-24 w-full rounded-md',
    },
  },
  defaultVariants: { shape: 'line' },
})
</script>
<template><span aria-hidden="true" :class="skeleton({ shape })" /></template>
