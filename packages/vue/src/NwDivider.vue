<script setup lang="ts">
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
  <Separator
    :orientation="orientation"
    :decorative="decorative"
    class="shrink-0 bg-line data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch"
  />
</template>
