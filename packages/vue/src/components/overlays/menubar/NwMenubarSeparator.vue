<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { MenubarSeparator, useForwardProps, type MenubarSeparatorProps } from 'reka-ui'
import { menu } from '../../../theme/menu.js'
import { cn } from '../../../utils/index.js'

export interface NwMenubarSeparatorProps extends MenubarSeparatorProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<NwMenubarSeparatorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <MenubarSeparator v-bind="forwarded" :class="cn(menu().separator(), props.class)" />
</template>
