<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  HoverCardArrow,
  HoverCardContent,
  HoverCardPortal,
  useForwardProps,
  type HoverCardContentProps,
} from 'reka-ui'
import { useThemeAttrs } from '../../../foundations/context.js'
import { hoverCard, type HoverCardVariants } from '../../../theme/hover-card.js'
import { cn } from '../../../utils/index.js'

/** Portalled preview card. Listeners such as `@escape-key-down` and popper props pass through to Reka. */
export interface NwHoverCardContentProps extends HoverCardContentProps {
  class?: HTMLAttributes['class']
  /** `glass` blurs what is behind the card. @default 'solid' */
  variant?: HoverCardVariants['variant']
  /** Draw an arrow pointing at the trigger. @default false */
  arrow?: boolean
}

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<NwHoverCardContentProps>(), {
  sideOffset: 8,
  arrowPadding: 12,
  arrow: false,
})
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'variant', 'arrow'))
const theme = useThemeAttrs()
const ui = computed(() => hoverCard({ variant: props.variant }))
</script>

<template>
  <HoverCardPortal>
    <HoverCardContent
      v-bind="{ ...theme, ...$attrs, ...forwarded }"
      :class="cn(ui.content(), props.class)"
    >
      <slot />
      <HoverCardArrow v-if="arrow" :class="ui.arrow()" :width="12" :height="6" />
    </HoverCardContent>
  </HoverCardPortal>
</template>
