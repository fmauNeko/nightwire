<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  PaginationLast,
  useForwardProps,
  useForwardExpose,
  type PaginationLastProps,
} from 'reka-ui'
import { ChevronsRight } from '@lucide/vue'
import { cn } from '../../../utils/index.js'
import { pagination } from '../../../theme/pagination.js'
export interface NwPaginationLastProps extends PaginationLastProps {
  class?: HTMLAttributes['class']
  label?: string
}
const props = withDefaults(defineProps<NwPaginationLastProps>(), { label: 'Last page' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <PaginationLast
    :ref="forwardRef"
    v-bind="forwarded"
    :aria-label="label"
    :class="cn(pagination().item(), props.class)"
    ><slot><ChevronsRight class="size-4 rtl:rotate-180" aria-hidden="true" /></slot
  ></PaginationLast>
</template>
