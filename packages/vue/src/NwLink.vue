<script setup lang="ts">
import { cn } from '@nightwire/tailwind/merge'
import { buttonStyle } from './theme.js'
import type { NwAppearance } from './theme.js'
withDefaults(defineProps<NwAppearance & { readonly href: string }>(), { variant: 'link' })
</script>
<template>
  <a
    :href="href"
    :class="
      cn(
        buttonStyle({ intent, variant, size, cut, wire, glow }),
        variant === 'link' &&
          !cut &&
          !wire &&
          'min-h-8 min-w-0 px-1 text-inherit not-disabled:hover:[--_fill:transparent] hover:no-underline',
      )
    "
    ><slot
  /></a>
</template>
