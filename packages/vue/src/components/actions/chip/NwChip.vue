<script setup lang="ts">
import { chipSlots } from '../../../theme/chip.js'
import { X } from '@lucide/vue'
import { interactive, tagStyle } from '../../../theme/shared.js'
import type { NwAppearance } from '../../../types.js'
defineProps<NwAppearance & { readonly removeLabel?: string; readonly disabled?: boolean }>()
defineEmits<{ remove: [] }>()
</script>
<template>
  <span :class="tagStyle({ intent, variant, size, cut, wire, glow })">
    <slot />
    <button
      v-if="removeLabel"
      type="button"
      :disabled="disabled"
      :aria-label="removeLabel"
      :title="removeLabel"
      :class="[chipSlots.close, interactive]"
      @click="$emit('remove')"
    >
      <X aria-hidden="true" :class="chipSlots.closeIcon" />
    </button>
  </span>
</template>
