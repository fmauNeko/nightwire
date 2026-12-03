<script lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { NwGlow } from '../../../types.js'

export interface NwCardProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
  readonly variant?: 'default' | 'flat' | 'glass' | 'interactive'
  readonly selected?: boolean
  /** Cut corners on the top-right and bottom-left. */
  readonly cut?: boolean
  /** Wire gradient edge. */
  readonly wire?: boolean
  readonly glow?: NwGlow
}
</script>

<script setup lang="ts">
import { Primitive } from 'reka-ui'
import { computed } from 'vue'
import { card } from '../../../theme/card.js'
import { cn } from '../../../utils/cn.js'

const props = withDefaults(defineProps<NwCardProps>(), { as: 'div' })
const classes = computed(() =>
  cn(
    card({
      variant: props.variant,
      selected: props.selected,
      cut: props.cut,
      wire: props.wire,
      glow: props.glow,
    }).base(),
    props.class,
  ),
)
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :class="classes"
    :data-selected="selected ? '' : undefined"
    data-slot="card"
    ><slot
  /></Primitive>
</template>
