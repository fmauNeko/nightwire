<script lang="ts">
import type { ToggleGroupItemProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { NwToggleSize, NwToggleVariant } from '../../../theme/toggle.js'

export interface NwToggleGroupItemProps extends ToggleGroupItemProps {
  readonly class?: HTMLAttributes['class']
  readonly variant?: NwToggleVariant
  readonly size?: NwToggleSize
}
</script>

<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { ToggleGroupItem, useForwardProps } from 'reka-ui'
import { computed, inject } from 'vue'
import { toggle } from '../../../theme/toggle.js'
import { cn } from '../../../utils/cn.js'
import { TOGGLE_GROUP_STYLE } from './context.js'

const props = defineProps<NwToggleGroupItemProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'variant', 'size'))
const group = inject(TOGGLE_GROUP_STYLE, null)
const classes = computed(() =>
  cn(
    toggle({
      variant: props.variant ?? group?.variant.value,
      size: props.size ?? group?.size.value,
    }),
    props.class,
  ),
)
</script>

<template>
  <ToggleGroupItem v-bind="forwarded" :class="classes"><slot /></ToggleGroupItem>
</template>
