<script setup lang="ts">
import { DrawerTrigger, useForwardProps, type DrawerTriggerProps } from 'reka-ui'

/** Unstyled: pass `as-child` to turn your own button into the trigger. */
export type NwDrawerTriggerProps = DrawerTriggerProps

const props = defineProps<NwDrawerTriggerProps>()
const forwarded = useForwardProps(props)
</script>

<template>
  <DrawerTrigger v-bind="forwarded">
    <slot />
  </DrawerTrigger>
</template>
