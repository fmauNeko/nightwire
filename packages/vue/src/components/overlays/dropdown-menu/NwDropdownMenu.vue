<script setup lang="ts">
import {
  DropdownMenuRoot,
  useForwardPropsEmits,
  type DropdownMenuRootEmits,
  type DropdownMenuRootProps,
} from 'reka-ui'

/** Modal defaults to false: a modal Reka menu hides the rest of the page with aria-hidden while focusable controls stay inside that hidden tree (axe aria-hidden-focus). Opt in with `modal` when outside interaction must be blocked. */
export type NwDropdownMenuProps = DropdownMenuRootProps

const props = withDefaults(defineProps<NwDropdownMenuProps>(), { modal: false })
const emits = defineEmits<DropdownMenuRootEmits>()
const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <DropdownMenuRoot v-slot="slotProps" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </DropdownMenuRoot>
</template>
