<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { MenubarGroup, useForwardProps, type MenubarGroupProps } from 'reka-ui'
import { menu } from '../../../theme/menu.js'
import { cn } from '../../../utils/index.js'

export interface NwMenubarGroupProps extends MenubarGroupProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<NwMenubarGroupProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <MenubarGroup v-bind="forwarded" :class="cn(menu().group(), props.class)">
    <slot />
  </MenubarGroup>
</template>
