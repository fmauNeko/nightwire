<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { DropdownMenuSeparator, useForwardProps, type DropdownMenuSeparatorProps } from 'reka-ui'
import { menu } from '../../../theme/menu.js'
import { cn } from '../../../utils/index.js'

export interface NwDropdownMenuSeparatorProps extends DropdownMenuSeparatorProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<NwDropdownMenuSeparatorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <DropdownMenuSeparator v-bind="forwarded" :class="cn(menu().separator(), props.class)" />
</template>
