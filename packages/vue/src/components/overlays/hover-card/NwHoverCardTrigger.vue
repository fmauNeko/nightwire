<script setup lang="ts">
import { HoverCardTrigger, useForwardProps, type HoverCardTriggerProps } from 'reka-ui'

/** Unstyled; renders an `<a>` by default. Pass `as-child` to use your own focusable element. */
export type NwHoverCardTriggerProps = HoverCardTriggerProps

const props = defineProps<NwHoverCardTriggerProps>()
const forwarded = useForwardProps(props)
</script>

<template>
  <HoverCardTrigger v-bind="forwarded">
    <slot />
  </HoverCardTrigger>
</template>
