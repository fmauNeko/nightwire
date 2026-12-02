<script setup lang="ts">
import { cell, paginationSlots } from '../../../theme/pagination.js'
import {
  PaginationRoot,
  PaginationList,
  PaginationListItem,
  PaginationEllipsis,
  PaginationPrev,
  PaginationNext,
} from 'reka-ui'
withDefaults(
  defineProps<{
    readonly total: number
    readonly pageSize?: number
    readonly siblingCount?: number
    readonly label?: string
    readonly previousLabel?: string
    readonly nextLabel?: string
  }>(),
  {
    pageSize: 10,
    siblingCount: 1,
    label: 'Pagination',
    previousLabel: 'Previous page',
    nextLabel: 'Next page',
  },
)
const page = defineModel<number>({ default: 1 })
</script>
<template>
  <PaginationRoot
    v-model:page="page"
    :total="total"
    :items-per-page="pageSize"
    :sibling-count="siblingCount"
    show-edges
    :aria-label="label"
  >
    <PaginationList v-slot="{ items }" :class="paginationSlots.list">
      <PaginationPrev :class="cell" :aria-label="previousLabel">{{ previousLabel }}</PaginationPrev>
      <template v-for="(item, index) in items" :key="index">
        <PaginationListItem
          v-if="item.type === 'page'"
          :value="item.value"
          :aria-current="page === item.value ? 'page' : undefined"
          :class="cell"
        >
          {{ item.value }}
        </PaginationListItem>
        <PaginationEllipsis
          v-else
          :index="index"
          aria-hidden="true"
          :class="paginationSlots.ellipsis"
          >…</PaginationEllipsis
        >
      </template>
      <PaginationNext :class="cell" :aria-label="nextLabel">{{ nextLabel }}</PaginationNext>
    </PaginationList>
  </PaginationRoot>
</template>
