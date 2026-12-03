<script setup lang="ts">
import { DrawerClose, useForwardProps, type DrawerCloseProps } from 'reka-ui'

/** Unstyled: closes the drawer. Use `as-child` with your own button. */
export type NwDrawerCloseProps = DrawerCloseProps

const props = defineProps<NwDrawerCloseProps>()
const forwarded = useForwardProps(props)
</script>

<template>
  <DrawerClose v-bind="forwarded">
    <slot />
  </DrawerClose>
</template>
