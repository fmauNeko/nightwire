<script setup lang="ts">
import { DropdownMenuTrigger, useForwardProps, type DropdownMenuTriggerProps } from 'reka-ui'

/** Unstyled: pass `as-child` to turn your own button into the trigger. */
export type NwDropdownMenuTriggerProps = DropdownMenuTriggerProps

const props = defineProps<NwDropdownMenuTriggerProps>()
const forwarded = useForwardProps(props)
</script>

<template>
  <DropdownMenuTrigger v-bind="forwarded">
    <slot />
  </DropdownMenuTrigger>
</template>
