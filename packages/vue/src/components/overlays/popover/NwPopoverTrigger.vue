<script setup lang="ts">
import { PopoverTrigger, useForwardProps, type PopoverTriggerProps } from 'reka-ui'

/** Unstyled: pass `as-child` to turn your own button into the trigger. */
export type NwPopoverTriggerProps = PopoverTriggerProps

const props = defineProps<NwPopoverTriggerProps>()
const forwarded = useForwardProps(props)
</script>

<template>
  <PopoverTrigger v-bind="forwarded">
    <slot />
  </PopoverTrigger>
</template>
