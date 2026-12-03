<script lang="ts">
import type { ToolbarButtonProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { NwAppearance } from '../../../types.js'

export interface NwToolbarButtonProps extends ToolbarButtonProps, NwAppearance {
  readonly class?: HTMLAttributes['class']
  /** Square icon-only button; name it with aria-label. */
  readonly icon?: boolean
}
</script>

<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { ToolbarButton, useForwardProps } from 'reka-ui'
import { computed } from 'vue'
import { buttonStyle } from '../../../theme/button.js'
import { cn } from '../../../utils/cn.js'

const props = withDefaults(defineProps<NwToolbarButtonProps>(), {
  variant: 'ghost',
  intent: 'neutral',
  size: 'sm',
})
const forwarded = useForwardProps(
  reactiveOmit(props, 'class', 'variant', 'intent', 'size', 'cut', 'wire', 'glow', 'icon'),
)
const classes = computed(() =>
  cn(
    buttonStyle({
      variant: props.variant,
      intent: props.intent,
      size: props.size,
      cut: props.cut,
      wire: props.wire,
      glow: props.glow,
      icon: props.icon,
    }),
    props.class,
  ),
)
</script>

<template>
  <ToolbarButton v-bind="forwarded" :class="classes"><slot /></ToolbarButton>
</template>
