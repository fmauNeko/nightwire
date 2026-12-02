<script setup lang="ts">
import { buttonSlots, buttonStyle } from '../../../theme/button.js'
import { LoaderCircle } from '@lucide/vue'
import type { NwAppearance } from '../../../types.js'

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
    <span :class="[buttonSlots.label, { [buttonSlots.loading]: loading }]"><slot /></span>
    <LoaderCircle v-if="loading" aria-hidden="true" :class="buttonSlots.spinner" />
  </button>
</template>
