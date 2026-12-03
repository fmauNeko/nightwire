<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  MenubarPortal,
  MenubarSubContent,
  useForwardPropsEmits,
  type MenubarSubContentEmits,
  type MenubarSubContentProps,
} from 'reka-ui'
import { useThemeAttrs } from '../../../foundations/context.js'
import { menu, type MenuVariants } from '../../../theme/menu.js'
import { cn } from '../../../utils/index.js'

/** Submenu panel, portalled so the scrolling parent menu never clips it. */
export interface NwMenubarSubContentProps extends MenubarSubContentProps {
  class?: HTMLAttributes['class']
  /** `glass` blurs what is behind the menu. @default 'solid' */
  variant?: MenuVariants['variant']
}

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<NwMenubarSubContentProps>(), {
  sideOffset: 4,
  alignOffset: -5,
})
const emits = defineEmits<MenubarSubContentEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'variant'), emits)
const theme = useThemeAttrs()
const ui = computed(() => menu({ variant: props.variant }))
</script>

<template>
  <MenubarPortal>
    <MenubarSubContent
      v-bind="{ ...theme, ...$attrs, ...forwarded }"
      :class="cn(ui.content(), props.class)"
    >
      <slot />
    </MenubarSubContent>
  </MenubarPortal>
</template>
