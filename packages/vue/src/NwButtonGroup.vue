<script setup lang="ts">
import { tv } from 'tailwind-variants'

defineProps<{ readonly orientation?: 'horizontal' | 'vertical'; readonly label: string }>()
const group = tv({
  base: 'inline-flex items-stretch gap-1',
  variants: { orientation: { horizontal: 'flex-wrap', vertical: 'flex-col' } },
  defaultVariants: { orientation: 'horizontal' },
})
</script>
<template>
  <div role="group" :aria-label="label" :class="group({ orientation })"><slot /></div>
</template>
