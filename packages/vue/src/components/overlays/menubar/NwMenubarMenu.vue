<script setup lang="ts">
import { MenubarMenu, useForwardProps, type MenubarMenuProps } from 'reka-ui'

/** One menu of the bar: a NwMenubarTrigger followed by its NwMenubarContent. */
export type NwMenubarMenuProps = MenubarMenuProps

const props = defineProps<NwMenubarMenuProps>()
const forwarded = useForwardProps(props)
</script>

<template>
  <MenubarMenu v-bind="forwarded">
    <slot />
  </MenubarMenu>
</template>
