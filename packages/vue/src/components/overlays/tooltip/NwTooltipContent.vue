<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  TooltipArrow,
  TooltipContent,
  TooltipPortal,
  useForwardPropsEmits,
  type TooltipContentEmits,
  type TooltipContentProps,
} from 'reka-ui'
import { useThemeAttrs } from '../../../foundations/context.js'
import { tooltip } from '../../../theme/tooltip.js'
import { cn } from '../../../utils/index.js'

/** DOM-rendered tooltip that also names itself as the trigger's accessible description. */
export interface NwTooltipContentProps extends TooltipContentProps {
  class?: HTMLAttributes['class']
  /** Draw an arrow pointing at the trigger. @default true */
  arrow?: boolean
}

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<NwTooltipContentProps>(), {
  sideOffset: 6,
  arrowPadding: 8,
  arrow: true,
})
const emits = defineEmits<TooltipContentEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'arrow'), emits)
const theme = useThemeAttrs()
const ui = tooltip()
</script>

<template>
  <TooltipPortal>
    <TooltipContent
      v-bind="{ ...theme, ...$attrs, ...forwarded }"
      :class="cn(ui.content(), props.class)"
    >
      <slot />
      <TooltipArrow v-if="arrow" :class="ui.arrow()" :width="10" :height="5" />
    </TooltipContent>
  </TooltipPortal>
</template>
