<script setup lang="ts">
import { dividerSlots } from '../../../theme/divider.js'
import { Separator } from 'reka-ui'
withDefaults(
  defineProps<{
    readonly orientation?: 'horizontal' | 'vertical'
    readonly decorative?: boolean
  }>(),
  { orientation: 'horizontal', decorative: false },
)
</script>
<template>
  <Separator :orientation="orientation" :decorative="decorative" :class="dividerSlots.root" />
</template>
