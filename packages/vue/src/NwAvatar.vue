<script setup lang="ts">
import { AvatarRoot, AvatarImage, AvatarFallback } from 'reka-ui'
import { tv } from 'tailwind-variants'
import type { NwSize } from './theme.js'
defineProps<{
  readonly name: string
  readonly src?: string
  readonly fallback?: string
  readonly size?: NwSize
  readonly decorative?: boolean
}>()
const avatar = tv({
  base: 'inline-grid shrink-0 place-items-center overflow-hidden rounded-full border border-line bg-panel-active text-fg',
  variants: {
    size: {
      xs: 'size-7 text-xs',
      sm: 'size-8 text-sm',
      md: 'size-10 text-base',
      lg: 'size-12 text-lg',
    },
  },
  defaultVariants: { size: 'md' },
})
</script>
<template>
  <AvatarRoot
    :role="decorative ? undefined : 'img'"
    :aria-label="decorative ? undefined : name"
    :aria-hidden="decorative || undefined"
    :class="avatar({ size })"
  >
    <AvatarImage v-if="src" :src="src" alt="" class="size-full object-cover" />
    <AvatarFallback aria-hidden="true" class="font-semibold">{{
      fallback ?? name.trim().slice(0, 1).toLocaleUpperCase()
    }}</AvatarFallback>
  </AvatarRoot>
</template>
