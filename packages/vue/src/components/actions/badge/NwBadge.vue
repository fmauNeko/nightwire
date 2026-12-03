<script lang="ts">
import type { AccentName } from '@nightwire/palette'
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { NwAppearance } from '../../../types.js'

export interface NwBadgeProps extends PrimitiveProps, NwAppearance {
  readonly class?: HTMLAttributes['class']
  /** One of the 12 palette accents; replaces the intent. */
  readonly accent?: AccentName
  /** Diamond status marker before the label. */
  readonly dot?: boolean
}
</script>

<script setup lang="ts">
import { Primitive } from 'reka-ui'
import { computed } from 'vue'
import { badgeStyle } from '../../../theme/badge.js'
import { cn } from '../../../utils/cn.js'

const props = withDefaults(defineProps<NwBadgeProps>(), { as: 'span' })
const classes = computed(() =>
  cn(
    badgeStyle({
      intent: props.accent ? undefined : props.intent,
      variant: props.variant,
      size: props.size,
      cut: props.cut,
      wire: props.wire,
      glow: props.glow,
      accent: props.accent,
      dot: props.dot,
    }),
    props.class,
  ),
)
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="classes"><slot /></Primitive>
</template>
