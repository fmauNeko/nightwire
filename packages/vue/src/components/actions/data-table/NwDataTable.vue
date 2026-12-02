<script setup lang="ts" generic="Row">
import { dataTableSlots } from '../../../theme/data-table.js'
import { ArrowDown, ArrowUp, ArrowUpDown } from '@lucide/vue'
import { computed } from 'vue'
import { interactive } from '../../../theme/shared.js'
import NwTable from '../table/NwTable.vue'
import type { NwColumn, NwSort } from '../../../types.js'

const props = withDefaults(
  defineProps<{
    readonly caption: string
    readonly rows: readonly Row[]
    readonly columns: readonly NwColumn<Row>[]
    readonly rowKey: (row: Row) => string | number
    readonly emptyText?: string
    readonly striped?: boolean
  }>(),
  { emptyText: 'No rows' },
)
const sort = defineModel<NwSort>('sort')
const activeColumn = computed(() =>
  props.columns.find((column) => column.sortable && column.key === sort.value?.key),
)
const sortedRows = computed(() => {
  const column = activeColumn.value
  if (!column || !sort.value) return props.rows
  const direction = sort.value.direction === 'ascending' ? 1 : -1
  return props.rows.toSorted(
    (left, right) =>
      direction *
      (column.compare
        ? column.compare(left, right)
        : compareValues(column.cell(left), column.cell(right))),
  )
})
function compareValues(left: string | number, right: string | number) {
  if (typeof left === 'number' && typeof right === 'number') return left - right
  return String(left).localeCompare(String(right), undefined, { numeric: true })
}
function toggle(key: string) {
  sort.value = {
    key,
    direction:
      sort.value?.key === key && sort.value.direction === 'ascending' ? 'descending' : 'ascending',
  }
}
</script>
<template>
  <NwTable :caption="caption" :striped="striped">
    <thead>
      <tr>
        <th
          v-for="column in columns"
          :key="column.key"
          scope="col"
          :aria-sort="column.key === activeColumn?.key ? sort?.direction : undefined"
        >
          <button
            v-if="column.sortable"
            type="button"
            :class="[dataTableSlots.sort, interactive]"
            @click="toggle(column.key)"
          >
            {{ column.label }}
            <component
              :is="
                column.key !== activeColumn?.key
                  ? ArrowUpDown
                  : sort?.direction === 'ascending'
                    ? ArrowUp
                    : ArrowDown
              "
              aria-hidden="true"
              :class="dataTableSlots.sortIcon"
            />
          </button>
          <template v-else>{{ column.label }}</template>
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="row in sortedRows" :key="rowKey(row)">
        <td v-for="column in columns" :key="column.key">
          <slot name="cell" :row="row" :column="column">{{ column.cell(row) }}</slot>
        </td>
      </tr>
      <tr v-if="!rows.length">
        <td :colspan="columns.length" :class="dataTableSlots.empty">{{ emptyText }}</td>
      </tr>
    </tbody>
  </NwTable>
</template>
