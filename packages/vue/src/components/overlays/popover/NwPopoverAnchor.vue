<script setup lang="ts">
import { PopoverAnchor, useForwardProps, type PopoverAnchorProps } from 'reka-ui'

/** Positions the popover against this element instead of the trigger. */
export type NwPopoverAnchorProps = PopoverAnchorProps

const props = defineProps<NwPopoverAnchorProps>()
const forwarded = useForwardProps(props)
</script>

<template>
  <PopoverAnchor v-bind="forwarded">
    <slot />
  </PopoverAnchor>
</template>
