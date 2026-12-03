<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ContextMenuGroup, useForwardProps, type ContextMenuGroupProps } from 'reka-ui'
import { menu } from '../../../theme/menu.js'
import { cn } from '../../../utils/index.js'

export interface NwContextMenuGroupProps extends ContextMenuGroupProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<NwContextMenuGroupProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <ContextMenuGroup v-bind="forwarded" :class="cn(menu().group(), props.class)">
    <slot />
  </ContextMenuGroup>
</template>
