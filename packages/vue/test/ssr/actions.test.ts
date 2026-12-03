import { expect, test } from 'vitest'
import { h } from 'vue'
import {
  NwAlert,
  NwAlertDescription,
  NwAlertTitle,
  NwAspectRatio,
  NwAvatar,
  NwAvatarFallback,
  NwAvatarGroup,
  NwAvatarImage,
  NwBadge,
  NwButton,
  NwButtonGroup,
  NwCard,
  NwCardContent,
  NwCardDescription,
  NwCardFooter,
  NwCardHeader,
  NwCardTitle,
  NwChip,
  NwCode,
  NwDataTable,
  NwEmpty,
  NwHudPanel,
  NwIconButton,
  NwKbd,
  NwKeyHint,
  NwLayout,
  NwLink,
  NwList,
  NwMeter,
  NwNeonText,
  NwProgress,
  NwRating,
  NwSeparator,
  NwSkeleton,
  NwSpinner,
  NwStat,
  NwStatBar,
  NwTable,
  NwTableBody,
  NwTableCaption,
  NwTableCell,
  NwTableFooter,
  NwTableHead,
  NwTableHeader,
  NwTableRow,
  NwToggle,
  NwToggleGroup,
  NwToggleGroupItem,
  NwToolbar,
  NwToolbarButton,
  NwToolbarLink,
  NwToolbarSeparator,
  NwToolbarToggleGroup,
  NwToolbarToggleItem,
} from '../../src/components/actions/index.js'
import { renderFamily } from './helpers.js'

interface Zone {
  readonly id: string
}

test.for([
  {
    name: 'NwAlert with title and description',
    node: h(NwAlert, { intent: 'danger', dismissible: true }, () => [
      h(NwAlertTitle, null, () => 'Link down'),
      h(NwAlertDescription, null, () => 'Rerouting'),
    ]),
    markers: ['role="alert"', 'Link down</p>', 'Rerouting</p>', 'aria-label="Dismiss"'],
  },
  {
    name: 'NwAspectRatio',
    node: h(NwAspectRatio, { ratio: 2 }, () => h('span', 'Feed')),
    markers: ['padding-bottom: 50%', 'data-reka-aspect-ratio-wrapper', '<span>Feed</span>'],
  },
  {
    name: 'NwAvatar default composition',
    node: h(NwAvatar, { name: 'Ari Chen', status: 'online' }),
    markers: ['role="img"', 'aria-label="Ari Chen, Online"', 'data-status="online"'],
  },
  {
    name: 'NwAvatarGroup with image and fallback parts',
    node: h(NwAvatarGroup, { label: 'Crew', max: 1 }, () => [
      h(NwAvatar, null, () => [
        h(NwAvatarImage, { src: '/ari.png' }),
        h(NwAvatarFallback, null, () => 'AC'),
      ]),
      h(NwAvatar, null, () => h(NwAvatarFallback, null, () => 'BO')),
    ]),
    markers: ['aria-label="Crew"', 'data-slot="avatar-group"', '+1'],
  },
  {
    name: 'NwBadge',
    node: h(NwBadge, { accent: 'synth', dot: true }, () => 'Synth'),
    markers: ['--nw-synth', 'Synth</span>'],
  },
  {
    name: 'NwButton',
    node: h(NwButton, { loading: true }, () => 'Connecting'),
    markers: ['type="button"', 'aria-busy="true"', 'disabled'],
  },
  {
    name: 'NwButtonGroup',
    node: h(NwButtonGroup, { label: 'Queue actions' }),
    markers: ['role="group"', 'aria-label="Queue actions"', 'data-orientation="horizontal"'],
  },
  {
    name: 'NwCard and its parts',
    node: h(NwCard, { as: 'article', selected: true }, () => [
      h(NwCardHeader, null, () => [
        h(NwCardTitle, null, () => 'Relay'),
        h(NwCardDescription, null, () => 'Uplink'),
      ]),
      h(NwCardContent, null, () => 'Stable'),
      h(NwCardFooter, null, () => 'Now'),
    ]),
    markers: ['<article', 'data-selected', 'Relay</h3>', 'data-slot="card-footer"'],
  },
  {
    name: 'NwHudPanel',
    node: h(NwHudPanel, { title: 'Relay', status: 'Online' }, () => 'Stable'),
    markers: ['<section', 'aria-labelledby=', 'Relay</h3>', 'Online'],
  },
  {
    name: 'NwKbd',
    node: h(NwKbd, { highlight: true }, () => 'F8'),
    markers: ['F8</kbd>'],
  },
  {
    name: 'NwKeyHint',
    node: h(NwKeyHint, { keys: ['Ctrl', 'K'], label: 'Search' }),
    markers: ['Ctrl</kbd>', 'K</kbd>', 'Search'],
  },
  {
    name: 'NwLink',
    node: h(NwLink, { href: 'https://example.com', external: true }, () => 'Docs'),
    markers: ['target="_blank"', 'rel="noopener noreferrer"', '(opens in a new tab)'],
  },
  {
    name: 'NwNeonText',
    node: h(NwNeonText, { as: 'h2', wire: true }, () => 'ONLINE'),
    markers: ['<h2', 'text-wire', 'ONLINE</h2>'],
  },
  {
    name: 'NwProgress',
    node: h(NwProgress, { label: 'Export', modelValue: 42 }),
    markers: ['role="progressbar"', 'aria-label="Export"', 'aria-valuenow="42"'],
  },
  {
    name: 'NwRating',
    node: h(NwRating, { label: 'Quality', modelValue: 3 }),
    markers: ['role="radiogroup"', 'aria-label="3 stars"'],
  },
  {
    name: 'NwRating read only',
    node: h(NwRating, { label: 'Score', modelValue: 3.5, readonly: true }),
    markers: ['role="img"', 'aria-label="Score: 3.5 out of 5 stars"'],
  },
  {
    name: 'NwSeparator',
    node: h(NwSeparator, { orientation: 'vertical' }),
    markers: ['role="separator"', 'aria-orientation="vertical"'],
  },
  {
    name: 'NwSkeleton',
    node: h(NwSkeleton, { shape: 'circle' }),
    markers: ['aria-hidden="true"', 'data-slot="skeleton"'],
  },
  {
    name: 'NwSpinner',
    node: h(NwSpinner, { label: 'Loading endpoint' }),
    markers: ['role="status"', 'Loading endpoint'],
  },
  {
    name: 'NwStatBar',
    node: h(NwStatBar, { label: 'Shield', value: 140 }),
    markers: ['role="meter"', 'aria-valuenow="100"', 'Shield'],
  },
  {
    name: 'NwTable and its parts',
    node: h(NwTable, { striped: true }, () => [
      h(NwTableCaption, null, () => 'Operators'),
      h(NwTableHeader, null, () =>
        h(NwTableRow, null, () => h(NwTableHead, { sort: 'ascending' }, () => 'Name')),
      ),
      h(NwTableBody, null, () =>
        h(NwTableRow, { selected: true }, () => h(NwTableCell, null, () => 'Ari')),
      ),
      h(NwTableFooter, null, () => h(NwTableRow, null, () => h(NwTableCell, null, () => '1'))),
    ]),
    markers: ['Operators</caption>', 'aria-sort="ascending"', 'aria-selected="true"', '<tfoot'],
  },
  {
    name: 'NwToggle',
    node: h(NwToggle, { 'aria-label': 'Bold', modelValue: true }, () => 'B'),
    markers: ['aria-pressed="true"', 'data-state="on"'],
  },
  {
    name: 'NwToggleGroup',
    node: h(NwToggleGroup, { type: 'single', modelValue: 'left', 'aria-label': 'Align' }, () => [
      h(NwToggleGroupItem, { value: 'left' }, () => 'Left'),
      h(NwToggleGroupItem, { value: 'right' }, () => 'Right'),
    ]),
    markers: ['role="group"', 'aria-label="Align"', 'aria-pressed="true"'],
  },
  {
    name: 'NwToolbar and its parts',
    node: h(NwToolbar, { 'aria-label': 'Editor tools' }, () => [
      h(NwToolbarButton, null, () => 'Cut'),
      h(NwToolbarSeparator),
      h(NwToolbarToggleGroup, { type: 'single', 'aria-label': 'Align' }, () =>
        h(NwToolbarToggleItem, { value: 'left' }, () => 'Left'),
      ),
      h(NwToolbarLink, { href: '#share' }, () => 'Share'),
    ]),
    markers: ['role="toolbar"', 'aria-label="Editor tools"', 'href="#share"', 'Left</button>'],
  },
  {
    name: 'NwIconButton',
    node: h(NwIconButton, { label: 'Attach filter' }),
    markers: ['aria-label="Attach filter"'],
  },
  {
    name: 'NwChip',
    node: h(NwChip, { removeLabel: 'Remove filter' }, () => 'Filter'),
    markers: ['aria-label="Remove filter"'],
  },
  {
    name: 'NwCode',
    node: h(NwCode, { block: true }, () => 'routeList()'),
    markers: ['<pre', 'routeList()'],
  },
  {
    name: 'NwMeter',
    node: h(NwMeter, { label: 'Capacity', value: 17 }),
    markers: ['<meter', 'value="17"'],
  },
  {
    name: 'NwStat',
    node: h(NwStat, { label: 'Latency', value: 7 }),
    markers: ['Latency</dt>'],
  },
  {
    name: 'NwDataTable',
    node: h(NwDataTable<Zone>, {
      caption: 'Latency',
      rows: [{ id: 'Arc' }],
      columns: [{ key: 'id', label: 'Zone', sortable: true, cell: (row: Zone) => row.id }],
      rowKey: (row: Zone) => row.id,
    }),
    markers: ['aria-label="Latency"', 'aria-sort="none"', 'Arc</td>'],
  },
  {
    name: 'NwEmpty',
    node: h(NwEmpty, { title: 'No replay sessions' }),
    markers: ['No replay sessions</strong>'],
  },
  {
    name: 'NwList',
    node: h(NwList, { ordered: true, items: ['Check connection'] }),
    markers: ['<ol', '<li>Check connection</li>'],
  },
  {
    name: 'NwLayout',
    node: h(NwLayout, { layout: 'stack' }, () => h('p', 'Stacked content')),
    markers: ['<p>Stacked content</p>'],
  },
] as const)('renders $name on the server', async ({ node, markers }) => {
  const html = await renderFamily(() => node)

  for (const marker of markers) expect(html).toContain(marker)
})
