<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  PaginationListItem,
  useForwardProps,
  useForwardExpose,
  type PaginationListItemProps,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { pagination } from '../../../theme/pagination.js'
export interface NwPaginationListItemProps extends PaginationListItemProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwPaginationListItemProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <PaginationListItem
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(pagination().item(), props.class)"
    ><slot>{{ value }}</slot></PaginationListItem
  >
</template>
