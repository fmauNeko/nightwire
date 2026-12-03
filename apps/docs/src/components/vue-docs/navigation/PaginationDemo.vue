<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  NwPagination,
  NwPaginationEllipsis,
  NwPaginationFirst,
  NwPaginationLast,
  NwPaginationList,
  NwPaginationListItem,
  NwPaginationNext,
  NwPaginationPrev,
  NwProvider,
} from '@nightwire/vue'

const events = Array.from(
  { length: 48 },
  (_, index) => `Event ${String(index + 1).padStart(2, '0')}: route update`,
)
const page = ref(1)
const perPage = 4
const visible = computed(() => events.slice((page.value - 1) * perPage, page.value * perPage))
</script>

<template>
  <NwProvider>
    <div class="grid w-full max-w-lg gap-4">
      <ul class="m-0 grid list-none gap-1 p-0 text-sm text-fg-muted">
        <li v-for="event in visible" :key="event">{{ event }}</li>
      </ul>
      <NwPagination
        v-model:page="page"
        :total="events.length"
        :items-per-page="perPage"
        :sibling-count="1"
        show-edges
        label="Event log pages"
      >
        <NwPaginationList v-slot="{ items }">
          <NwPaginationFirst />
          <NwPaginationPrev />
          <template v-for="(item, index) in items" :key="index">
            <NwPaginationListItem v-if="item.type === 'page'" :value="item.value" />
            <NwPaginationEllipsis v-else />
          </template>
          <NwPaginationNext />
          <NwPaginationLast />
        </NwPaginationList>
      </NwPagination>
    </div>
  </NwProvider>
</template>
