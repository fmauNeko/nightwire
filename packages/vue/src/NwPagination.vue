<script setup lang="ts">
import {
  PaginationRoot,
  PaginationList,
  PaginationListItem,
  PaginationEllipsis,
  PaginationPrev,
  PaginationNext,
} from 'reka-ui'
import { interactive } from './theme.js'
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
const cell = `grid min-h-8 min-w-8 place-items-center rounded-sm px-2 text-sm hover:bg-panel-hover data-selected:bg-panel-active data-selected:font-bold ${interactive}`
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
    <PaginationList v-slot="{ items }" class="flex flex-wrap items-center gap-1">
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
        <PaginationEllipsis v-else :index="index" aria-hidden="true" class="px-1"
          >…</PaginationEllipsis
        >
      </template>
      <PaginationNext :class="cell" :aria-label="nextLabel">{{ nextLabel }}</PaginationNext>
    </PaginationList>
  </PaginationRoot>
</template>
