<script setup lang="ts">
import { LoaderCircle } from '@lucide/vue'
import { tv } from 'tailwind-variants'
import type { NwSize } from './theme.js'
defineProps<{ readonly label?: string; readonly size?: NwSize }>()
const spinner = tv({
  base: 'motion-safe:animate-spin',
  variants: { size: { xs: 'size-3', sm: 'size-4', md: 'size-6', lg: 'size-8' } },
  defaultVariants: { size: 'md' },
})
</script>
<template>
  <span
    :role="label ? 'status' : undefined"
    :aria-hidden="label ? undefined : true"
    class="inline-flex items-center gap-2 text-fg"
  >
    <LoaderCircle aria-hidden="true" :class="spinner({ size })" />
    <span v-if="label" class="sr-only">{{ label }}</span>
  </span>
</template>
