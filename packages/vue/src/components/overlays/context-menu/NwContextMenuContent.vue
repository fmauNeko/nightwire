<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ContextMenuPortal,
  ContextMenuContent,
  useForwardPropsEmits,
  type ContextMenuContentEmits,
  type ContextMenuContentProps,
} from 'reka-ui'
import { useThemeAttrs } from '../../../foundations/context.js'
import { menu, type MenuVariants } from '../../../theme/menu.js'
import { cn } from '../../../utils/index.js'

/** Portalled menu panel. Popper props are forwarded to Reka. */
export interface NwContextMenuContentProps extends ContextMenuContentProps {
  class?: HTMLAttributes['class']
  /** `glass` blurs what is behind the menu. @default 'solid' */
  variant?: MenuVariants['variant']
}

defineOptions({ inheritAttrs: false })

const props = defineProps<NwContextMenuContentProps>()
const emits = defineEmits<ContextMenuContentEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'variant'), emits)
const theme = useThemeAttrs()
const ui = computed(() => menu({ variant: props.variant }))
</script>

<template>
  <ContextMenuPortal>
    <ContextMenuContent
      v-bind="{ ...theme, ...$attrs, ...forwarded }"
      :class="cn(ui.content(), props.class)"
    >
      <slot />
    </ContextMenuContent>
  </ContextMenuPortal>
</template>
