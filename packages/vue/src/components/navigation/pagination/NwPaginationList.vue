<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  PaginationList,
  useForwardProps,
  useForwardExpose,
  type PaginationListProps,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { pagination } from '../../../theme/pagination.js'
export interface NwPaginationListProps extends PaginationListProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwPaginationListProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <PaginationList
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn(pagination().list(), props.class)"
    ><slot v-bind="slotProps"
  /></PaginationList>
</template>
