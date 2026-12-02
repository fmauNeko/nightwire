<script setup lang="ts">
import { linkSlots } from '../../../theme/link.js'
import { cn } from '../../../utils/cn.js'
import { buttonStyle } from '../../../theme/button.js'
import type { NwAppearance } from '../../../types.js'
withDefaults(defineProps<NwAppearance & { readonly href: string }>(), { variant: 'link' })
</script>
<template>
  <a
    :href="href"
    :class="
      cn(
        buttonStyle({ intent, variant, size, cut, wire, glow }),
        variant === 'link' && !cut && !wire && linkSlots.plain,
      )
    "
    ><slot
  /></a>
</template>
