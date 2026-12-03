<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  PaginationRoot,
  useForwardPropsEmits,
  useForwardExpose,
  type PaginationRootProps,
  type PaginationRootEmits,
} from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { intents } from '../../../theme/shared.js'
import type { NavigationSize } from '../../../theme/navigation.js'
import { pagination } from '../../../theme/pagination.js'
import type { NwIntent } from '../../../types.js'
import NwPaginationList from './NwPaginationList.vue'
import NwPaginationListItem from './NwPaginationListItem.vue'
import NwPaginationEllipsis from './NwPaginationEllipsis.vue'
import NwPaginationFirst from './NwPaginationFirst.vue'
import NwPaginationPrev from './NwPaginationPrev.vue'
import NwPaginationNext from './NwPaginationNext.vue'
import NwPaginationLast from './NwPaginationLast.vue'
export interface NwPaginationProps extends Omit<PaginationRootProps, 'itemsPerPage'> {
  class?: HTMLAttributes['class']
  itemsPerPage?: number
  size?: NavigationSize
  intent?: NwIntent
  label?: string
}
const props = withDefaults(defineProps<NwPaginationProps>(), {
  itemsPerPage: 10,
  size: 'md',
  intent: 'primary',
  label: 'Pagination',
})
const emits = defineEmits<PaginationRootEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'size', 'intent', 'label'),
  emits,
)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <PaginationRoot
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :aria-label="label"
    :data-size="size"
    :class="cn(pagination().root(), intents[intent], props.class)"
  >
    <slot v-if="$slots.default" v-bind="slotProps" />
    <NwPaginationList v-else v-slot="{ items }">
      <NwPaginationFirst />
      <NwPaginationPrev />
      <template v-for="(item, index) in items" :key="index">
        <NwPaginationListItem v-if="item.type === 'page'" :value="item.value" />
        <NwPaginationEllipsis v-else />
      </template>
      <NwPaginationNext />
      <NwPaginationLast />
    </NwPaginationList>
  </PaginationRoot>
</template>
