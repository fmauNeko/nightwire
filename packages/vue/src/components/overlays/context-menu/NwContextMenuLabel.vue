<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ContextMenuLabel, useForwardProps, type ContextMenuLabelProps } from 'reka-ui'
import { menu } from '../../../theme/menu.js'
import { cn } from '../../../utils/index.js'

/** Mono eyebrow heading for a group of items. */
export interface NwContextMenuLabelProps extends ContextMenuLabelProps {
  class?: HTMLAttributes['class']
  /** Indent to line up with checkbox and radio items. @default false */
  inset?: boolean
}

const props = withDefaults(defineProps<NwContextMenuLabelProps>(), { inset: false })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'inset'))
const ui = computed(() => menu({ inset: props.inset }))
</script>

<template>
  <ContextMenuLabel v-bind="forwarded" :class="cn(ui.label(), props.class)">
    <slot />
  </ContextMenuLabel>
</template>
