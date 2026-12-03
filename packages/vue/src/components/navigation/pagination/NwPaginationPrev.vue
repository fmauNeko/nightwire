<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  PaginationPrev,
  useForwardProps,
  useForwardExpose,
  type PaginationPrevProps,
} from 'reka-ui'
import { ChevronLeft } from '@lucide/vue'
import { cn } from '../../../utils/index.js'
import { pagination } from '../../../theme/pagination.js'
export interface NwPaginationPrevProps extends PaginationPrevProps {
  class?: HTMLAttributes['class']
  label?: string
}
const props = withDefaults(defineProps<NwPaginationPrevProps>(), { label: 'Previous page' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <PaginationPrev
    :ref="forwardRef"
    v-bind="forwarded"
    :aria-label="label"
    :class="cn(pagination().item(), props.class)"
    ><slot><ChevronLeft class="size-4 rtl:rotate-180" aria-hidden="true" /></slot
  ></PaginationPrev>
</template>
