<script setup lang="ts">
import {
  DrawerRoot,
  useForwardPropsEmits,
  type DrawerRootEmits,
  type DrawerRootProps,
} from 'reka-ui'

/** Swipeable drawer. `swipeDirection` picks the edge: `down` (default, bottom sheet), `up` (top sheet), `left` or `right` (side panels). Supports Reka snap points. */
export type NwDrawerProps = DrawerRootProps

const props = defineProps<NwDrawerProps>()
const emits = defineEmits<DrawerRootEmits>()
const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <DrawerRoot v-slot="slotProps" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </DrawerRoot>
</template>
