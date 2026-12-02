import { expect, test } from 'vitest'
import { h } from 'vue'
import {
  NwAlert,
  NwAvatar,
  NwBadge,
  NwButton,
  NwButtonGroup,
  NwIconButton,
  NwCard,
  NwChip,
  NwCode,
  NwKbd,
  NwLink,
  NwProgress,
  NwMeter,
  NwSkeleton,
  NwSpinner,
  NwStat,
  NwTable,
  NwDataTable,
  NwDivider,
  NwEmpty,
  NwList,
  NwLayout,
} from '../../src/components/actions/index.js'
import { renderFamily } from './helpers.js'

test.for([
  {
    name: 'NwAlert',
    node: h(NwAlert, { title: 'Link down', urgent: true }),
    marker: 'role="alert"',
  },
  { name: 'NwAvatar', node: h(NwAvatar, { name: 'Ari Chen' }), marker: 'aria-label="Ari Chen"' },
  { name: 'NwBadge', node: h(NwBadge, null, () => 'Connected'), marker: 'Connected' },
  {
    name: 'NwButton',
    node: h(NwButton, { loading: true }, () => 'Connecting'),
    marker: 'aria-busy="true"',
  },
  {
    name: 'NwButtonGroup',
    node: h(NwButtonGroup, { label: 'Queue actions' }),
    marker: 'aria-label="Queue actions"',
  },
  {
    name: 'NwIconButton',
    node: h(NwIconButton, { label: 'Attach filter' }),
    marker: 'aria-label="Attach filter"',
  },
  {
    name: 'NwCard',
    node: h(NwCard, { as: 'article' }, () => 'Endpoint detail'),
    marker: '<article',
  },
  {
    name: 'NwChip',
    node: h(NwChip, { removeLabel: 'Remove filter' }, () => 'Filter'),
    marker: 'aria-label="Remove filter"',
  },
  { name: 'NwCode', node: h(NwCode, { block: true }, () => 'routeList()'), marker: 'routeList()' },
  { name: 'NwKbd', node: h(NwKbd, null, () => 'F8'), marker: 'F8</kbd>' },
  {
    name: 'NwLink',
    node: h(NwLink, { href: '/endpoints' }, () => 'Endpoints'),
    marker: 'href="/endpoints"',
  },
  {
    name: 'NwProgress',
    node: h(NwProgress, { label: 'Export', value: 42 }),
    marker: 'aria-valuenow="42"',
  },
  { name: 'NwMeter', node: h(NwMeter, { label: 'Capacity', value: 17 }), marker: 'value="17"' },
  { name: 'NwSkeleton', node: h(NwSkeleton, { shape: 'circle' }), marker: 'aria-hidden="true"' },
  { name: 'NwSpinner', node: h(NwSpinner, { label: 'Loading endpoint' }), marker: 'role="status"' },
  { name: 'NwStat', node: h(NwStat, { label: 'Latency', value: 7 }), marker: 'Latency</dt>' },
  {
    name: 'NwTable',
    node: h(NwTable, { caption: 'Connection settings' }, () => h('tbody')),
    marker: 'aria-label="Connection settings"',
  },
  {
    name: 'NwDataTable',
    node: h(NwDataTable, {
      caption: 'Latency',
      rows: [{ id: 'Arc' }],
      columns: [{ key: 'id', label: 'Zone', cell: (row: unknown) => (row as { id: string }).id }],
      rowKey: (row: unknown) => (row as { id: string }).id,
    }),
    marker: 'Arc</td>',
  },
  {
    name: 'NwDivider',
    node: h(NwDivider, { orientation: 'vertical' }),
    marker: 'role="separator"',
  },
  {
    name: 'NwEmpty',
    node: h(NwEmpty, { title: 'No replay sessions' }),
    marker: 'No replay sessions</strong>',
  },
  {
    name: 'NwList',
    node: h(NwList, { ordered: true, items: ['Check connection'] }),
    marker: '<li>Check connection</li>',
  },
  {
    name: 'NwLayout',
    node: h(NwLayout, { layout: 'stack' }, () => h('p', 'Stacked content')),
    marker: '<p>Stacked content</p>',
  },
] as const)('renders $name on the server', async ({ node, marker }) => {
  const html = await renderFamily(() => node)

  expect(html).toContain(marker)
})
