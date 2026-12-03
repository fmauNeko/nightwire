<script lang="ts">
import type { ToolbarToggleGroupProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { NwToggleSize, NwToggleVariant } from '../../../theme/toggle.js'

export interface NwToolbarToggleGroupProps extends ToolbarToggleGroupProps {
  readonly class?: HTMLAttributes['class']
  readonly variant?: NwToggleVariant
  readonly size?: NwToggleSize
}
</script>

<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { ToolbarToggleGroup, type ToolbarToggleGroupEmits, useForwardPropsEmits } from 'reka-ui'
import { computed, provide } from 'vue'
import { toolbar } from '../../../theme/toolbar.js'
import { cn } from '../../../utils/cn.js'
import { TOGGLE_GROUP_STYLE } from '../toggle/context.js'

const props = withDefaults(defineProps<NwToolbarToggleGroupProps>(), {
  variant: 'default',
  size: 'sm',
})
const emits = defineEmits<ToolbarToggleGroupEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'variant', 'size'), emits)
provide(TOGGLE_GROUP_STYLE, {
  variant: computed(() => props.variant),
  size: computed(() => props.size),
})
const classes = computed(() => cn(toolbar().toggleGroup(), props.class))
</script>

<template>
  <ToolbarToggleGroup v-bind="forwarded" :class="classes"><slot /></ToolbarToggleGroup>
</template>
