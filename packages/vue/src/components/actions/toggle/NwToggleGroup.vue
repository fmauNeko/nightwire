<script lang="ts">
import type { ToggleGroupRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { NwToggleSize, NwToggleVariant } from '../../../theme/toggle.js'

export interface NwToggleGroupProps extends ToggleGroupRootProps {
  readonly class?: HTMLAttributes['class']
  /** Style of every item that does not set its own. */
  readonly variant?: NwToggleVariant
  readonly size?: NwToggleSize
}
</script>

<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { ToggleGroupRoot, type ToggleGroupRootEmits, useForwardPropsEmits } from 'reka-ui'
import { computed, provide } from 'vue'
import { toggleGroup } from '../../../theme/toggle-group.js'
import { cn } from '../../../utils/cn.js'
import { TOGGLE_GROUP_STYLE } from './context.js'

const props = defineProps<NwToggleGroupProps>()
const emits = defineEmits<ToggleGroupRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'variant', 'size'), emits)
provide(TOGGLE_GROUP_STYLE, {
  variant: computed(() => props.variant),
  size: computed(() => props.size),
})
const classes = computed(() => cn(toggleGroup({ orientation: props.orientation }), props.class))
</script>

<template>
  <ToggleGroupRoot v-bind="forwarded" :class="classes"><slot /></ToggleGroupRoot>
</template>
