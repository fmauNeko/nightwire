<script setup lang="ts">
import { X } from '@lucide/vue'
import { interactive, tagStyle } from './theme.js'
import type { NwAppearance } from './theme.js'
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
      :class="[
        'grid size-6 shrink-0 place-items-center rounded-full hover:bg-panel-hover hover:text-fg',
        interactive,
      ]"
      @click="$emit('remove')"
    >
      <X aria-hidden="true" class="size-3" />
    </button>
  </span>
</template>
