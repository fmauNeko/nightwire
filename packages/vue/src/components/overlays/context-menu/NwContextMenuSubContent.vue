<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ContextMenuPortal,
  ContextMenuSubContent,
  useForwardPropsEmits,
  type ContextMenuSubContentEmits,
  type ContextMenuSubContentProps,
} from 'reka-ui'
import { useThemeAttrs } from '../../../foundations/context.js'
import { menu, type MenuVariants } from '../../../theme/menu.js'
import { cn } from '../../../utils/index.js'

/** Submenu panel, portalled so the scrolling parent menu never clips it. */
export interface NwContextMenuSubContentProps extends ContextMenuSubContentProps {
  class?: HTMLAttributes['class']
  /** `glass` blurs what is behind the menu. @default 'solid' */
  variant?: MenuVariants['variant']
}

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<NwContextMenuSubContentProps>(), {
  sideOffset: 4,
  alignOffset: -5,
})
const emits = defineEmits<ContextMenuSubContentEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'variant'), emits)
const theme = useThemeAttrs()
const ui = computed(() => menu({ variant: props.variant }))
</script>

<template>
  <ContextMenuPortal>
    <ContextMenuSubContent
      v-bind="{ ...theme, ...$attrs, ...forwarded }"
      :class="cn(ui.content(), props.class)"
    >
      <slot />
    </ContextMenuSubContent>
  </ContextMenuPortal>
</template>
