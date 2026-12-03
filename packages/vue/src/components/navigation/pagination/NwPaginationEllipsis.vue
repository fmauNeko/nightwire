<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  PaginationEllipsis,
  useForwardProps,
  useForwardExpose,
  type PaginationEllipsisProps,
} from 'reka-ui'
import { Ellipsis } from '@lucide/vue'
import { cn } from '../../../utils/index.js'
import { pagination } from '../../../theme/pagination.js'
export interface NwPaginationEllipsisProps extends PaginationEllipsisProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwPaginationEllipsisProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <PaginationEllipsis
    :ref="forwardRef"
    v-bind="forwarded"
    aria-hidden="true"
    :class="cn(pagination().ellipsis(), props.class)"
    ><slot><Ellipsis class="size-4" aria-hidden="true" /></slot
  ></PaginationEllipsis>
</template>
