<script setup lang="ts" generic="Row">
import { computed } from 'vue'
import { dataTableSlots } from '../../../theme/data-table.js'
import { interactive } from '../../../theme/shared.js'
import type { NwColumn, NwSort } from '../../../types.js'
import NwTable from '../table/NwTable.vue'
import NwTableBody from '../table/NwTableBody.vue'
import NwTableCell from '../table/NwTableCell.vue'
import NwTableHead from '../table/NwTableHead.vue'
import NwTableHeader from '../table/NwTableHeader.vue'
import NwTableRow from '../table/NwTableRow.vue'

const props = withDefaults(
  defineProps<{
    readonly caption: string
    readonly rows: readonly Row[]
    readonly columns: readonly NwColumn<Row>[]
    readonly rowKey: (row: Row) => string | number
    readonly emptyText?: string
    readonly striped?: boolean
    readonly hover?: boolean
    readonly compact?: boolean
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
function sortOf(column: NwColumn<Row>) {
  if (!column.sortable) return undefined
  return column.key === activeColumn.value?.key ? sort.value?.direction : 'none'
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
  <NwTable :caption="caption" :striped="striped" :hover="hover" :compact="compact">
    <NwTableHeader>
      <NwTableRow>
        <NwTableHead v-for="column in columns" :key="column.key" :sort="sortOf(column)">
          <button
            v-if="column.sortable"
            type="button"
            :class="[dataTableSlots.sort, interactive]"
            @click="toggle(column.key)"
          >
            {{ column.label }}
          </button>
          <template v-else>{{ column.label }}</template>
        </NwTableHead>
      </NwTableRow>
    </NwTableHeader>
    <NwTableBody>
      <NwTableRow v-for="row in sortedRows" :key="rowKey(row)">
        <NwTableCell v-for="column in columns" :key="column.key">
          <slot name="cell" :row="row" :column="column">{{ column.cell(row) }}</slot>
        </NwTableCell>
      </NwTableRow>
      <NwTableRow v-if="!rows.length">
        <NwTableCell :colspan="columns.length" :class="dataTableSlots.empty">{{
          emptyText
        }}</NwTableCell>
      </NwTableRow>
    </NwTableBody>
  </NwTable>
</template>
