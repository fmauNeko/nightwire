<script setup lang="ts">
import { LoaderCircle } from '@lucide/vue'
import { buttonStyle } from './theme.js'
import type { NwAppearance } from './theme.js'

withDefaults(
  defineProps<
    NwAppearance & {
      readonly disabled?: boolean
      readonly loading?: boolean
      readonly icon?: boolean
      readonly type?: 'button' | 'submit' | 'reset'
    }
  >(),
  { type: 'button' },
)
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :aria-busy="loading || undefined"
    :class="buttonStyle({ intent, variant, size, cut, wire, glow, icon })"
  >
    <span class="inline-flex items-center gap-[inherit]" :class="{ 'opacity-0': loading }"
      ><slot
    /></span>
    <LoaderCircle
      v-if="loading"
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 m-auto size-4 motion-safe:animate-spin"
    />
  </button>
</template>
