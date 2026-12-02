<script setup lang="ts">
import NwButton from './NwButton.vue'
import type { NwAppearance } from './theme.js'

defineProps<
  NwAppearance & { readonly label: string; readonly disabled?: boolean; readonly loading?: boolean }
>()
</script>
<template>
  <NwButton
    icon
    :aria-label="label"
    :title="label"
    :disabled="disabled"
    :loading="loading"
    :intent="intent"
    :variant="variant"
    :size="size"
    :cut="cut"
    :wire="wire"
    :glow="glow"
    ><slot
  /></NwButton>
</template>
