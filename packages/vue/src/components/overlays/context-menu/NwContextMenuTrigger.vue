<script setup lang="ts">
import { ContextMenuTrigger, useForwardProps, type ContextMenuTriggerProps } from 'reka-ui'

/** Unstyled area that opens the menu on right-click or long-press, at the pointer position. */
export type NwContextMenuTriggerProps = ContextMenuTriggerProps

const props = defineProps<NwContextMenuTriggerProps>()
const forwarded = useForwardProps(props)
</script>

<template>
  <ContextMenuTrigger v-bind="forwarded">
    <slot />
  </ContextMenuTrigger>
</template>
