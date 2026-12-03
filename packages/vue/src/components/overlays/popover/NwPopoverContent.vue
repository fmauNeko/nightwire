<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { X } from '@lucide/vue'
import {
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverPortal,
  useForwardPropsEmits,
  type PopoverContentEmits,
  type PopoverContentProps,
} from 'reka-ui'
import { useThemeAttrs } from '../../../foundations/context.js'
import { popover, type PopoverVariants } from '../../../theme/popover.js'
import { cn } from '../../../utils/index.js'

/** Portalled popover panel. `side`, `align`, `sideOffset` and collision options are forwarded to Reka. */
export interface NwPopoverContentProps extends PopoverContentProps {
  class?: HTMLAttributes['class']
  /** Minimum width preset: sm 12rem, md 16rem, lg 22rem. @default 'md' */
  size?: PopoverVariants['size']
  /** `glass` blurs what is behind the panel. @default 'solid' */
  variant?: PopoverVariants['variant']
  /** Draw an arrow pointing at the trigger. @default false */
  arrow?: boolean
  /** Render an icon close button in the top-end corner. @default false */
  showClose?: boolean
  /** Accessible name of the close button. @default 'Close' */
  closeLabel?: string
}

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<NwPopoverContentProps>(), {
  sideOffset: 6,
  arrowPadding: 12,
  arrow: false,
  showClose: false,
  closeLabel: 'Close',
})
const emits = defineEmits<PopoverContentEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'size', 'variant', 'arrow', 'showClose', 'closeLabel'),
  emits,
)
const theme = useThemeAttrs()
const ui = computed(() =>
  popover({ size: props.size, variant: props.variant, showClose: props.showClose }),
)
</script>

<template>
  <PopoverPortal>
    <PopoverContent
      v-bind="{ ...theme, ...$attrs, ...forwarded }"
      :class="cn(ui.content(), props.class)"
    >
      <slot />
      <PopoverClose v-if="showClose" :class="ui.close()" :aria-label="closeLabel">
        <X aria-hidden="true" />
      </PopoverClose>
      <PopoverArrow v-if="arrow" :class="ui.arrow()" :width="12" :height="6" />
    </PopoverContent>
  </PopoverPortal>
</template>
