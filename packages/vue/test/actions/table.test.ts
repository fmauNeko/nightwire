import { expect, test } from 'vitest'
import { userEvent } from 'vitest/browser'
import { defineComponent, h, ref } from 'vue'
import {
  NwDataTable,
  NwTable,
  NwTableBody,
  NwTableCaption,
  NwTableCell,
  NwTableFooter,
  NwTableHead,
  NwTableHeader,
  NwTableRow,
} from '../../src/components/actions/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'
import type { NwColumn, NwSort } from '../../src/types.js'

const Harness = defineComponent({
  props: { striped: Boolean, compact: Boolean },
  setup: (props) => () =>
    h(NwTable, { striped: props.striped, compact: props.compact, hover: true }, () => [
      h(NwTableCaption, null, () => 'Operators'),
      h(NwTableHeader, null, () =>
        h(NwTableRow, null, () => [
          h(NwTableHead, { sort: 'ascending' }, () => 'Name'),
          h(NwTableHead, { sort: 'none' }, () => 'Rank'),
          h(NwTableHead, null, () => 'Status'),
        ]),
      ),
      h(NwTableBody, null, () => [
        h(NwTableRow, { selected: true }, () => [
          h(NwTableCell, null, () => 'Ari'),
          h(NwTableCell, null, () => '1'),
          h(NwTableCell, null, () => 'Active'),
        ]),
        h(NwTableRow, null, () => [
          h(NwTableCell, null, () => 'Bo'),
          h(NwTableCell, null, () => '2'),
          h(NwTableCell, null, () => 'Idle'),
        ]),
      ]),
      h(NwTableFooter, null, () =>
        h(NwTableRow, null, () => h(NwTableCell, { colspan: 3 }, () => '2 operators')),
      ),
    ]),
})

test('NwTable renders table semantics with sort state and caption', async () => {
  const screen = await renderWithProvider(Harness, { props: { striped: true } })
  await expect.element(screen.getByRole('table', { name: 'Operators' })).toBeVisible()
  const sortOf = (name: string) =>
    screen.getByRole('columnheader', { name }).element().getAttribute('aria-sort')
  expect(sortOf('Name')).toBe('ascending')
  expect(sortOf('Rank')).toBe('none')
  expect(sortOf('Status')).toBeNull()
  await expectNoAxeViolations(screen.container)
})

test('NwTableRow marks the selected row and compact shrinks the cell padding', async () => {
  const regular = await renderWithProvider(Harness)
  const row = regular.getByRole('row', { name: /Ari/ }).element()
  expect(row.hasAttribute('data-selected')).toBe(true)
  expect(row.getAttribute('aria-selected')).toBe('true')
  const height = (screen: typeof regular) =>
    screen.getByRole('cell', { name: 'Bo' }).element().getBoundingClientRect().height
  const regularHeight = height(regular)
  regular.unmount()
  const compact = await renderWithProvider(Harness, { props: { compact: true } })
  expect(height(compact)).toBeLessThan(regularHeight)
})

test('NwTable caption names a keyboard-focusable scroll region', async () => {
  const screen = await renderWithProvider(NwTable, {
    props: { caption: 'Connection settings' },
    slots: {
      default: () =>
        h(NwTableBody, null, () =>
          h(NwTableRow, null, () => [
            h(NwTableCell, null, () => 'Transport'),
            h(NwTableCell, null, () => 'HTTPS'),
          ]),
        ),
    },
  })
  const region = screen.getByRole('region', { name: 'Connection settings' })
  await userEvent.tab()
  await expect.element(region).toHaveFocus()
  await expect.element(screen.getByRole('table', { name: 'Connection settings' })).toBeVisible()
  await expectNoAxeViolations(screen.container)
})

interface Zone {
  readonly name: string
  readonly time: number
}
const rows: readonly Zone[] = [
  { name: 'Circuit', time: 23 },
  { name: 'Arc', time: 7 },
]
const columns: readonly NwColumn<Zone>[] = [
  { key: 'name', label: 'Zone', cell: (row) => row.name },
  { key: 'time', label: 'Latency (ms)', cell: (row) => row.time, sortable: true },
]

test('NwDataTable sorts by a column and reflects the state in aria-sort', async () => {
  const sort = ref<NwSort>()
  const Table = defineComponent({
    setup: () => () =>
      h(NwDataTable<Zone>, {
        caption: 'Observed latency',
        rows,
        columns,
        rowKey: (row: Zone) => row.name,
        sort: sort.value,
        'onUpdate:sort': (next: NwSort | undefined) => (sort.value = next),
      }),
  })
  const screen = await renderWithProvider(Table)
  const table = screen.getByRole('table', { name: 'Observed latency' })
  const header = table.getByRole('columnheader', { name: 'Latency (ms)' })
  await expect.element(header).toHaveAttribute('aria-sort', 'none')
  await header.getByRole('button').click()
  await expect.element(header).toHaveAttribute('aria-sort', 'ascending')
  await expect
    .element(table.getByRole('row').nth(1).getByRole('cell').first())
    .toHaveTextContent('Arc')
  await header.getByRole('button').click()
  await expect.element(header).toHaveAttribute('aria-sort', 'descending')
  expect(sort.value).toEqual({ key: 'time', direction: 'descending' })
  await expectNoAxeViolations(screen.container)
})

test('NwDataTable shows the empty text when there are no rows', async () => {
  const screen = await renderWithProvider(NwDataTable, {
    props: {
      caption: 'Pending',
      rows: [],
      columns,
      rowKey: (row: Zone) => row.name,
      emptyText: 'No measurements pending',
    },
  })
  await expect.element(screen.getByRole('cell', { name: 'No measurements pending' })).toBeVisible()
})
