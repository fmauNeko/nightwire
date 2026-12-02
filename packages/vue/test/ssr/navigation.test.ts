import { expect, test } from 'vitest'
import { h } from 'vue'
import {
  NwAccordion,
  NwBreadcrumbs,
  NwPagination,
  NwTabs,
  NwNavbar,
  NwSidenav,
  NwSteps,
} from '../../src/components/navigation/index.js'
import { renderFamily } from './helpers.js'

test.for([
  {
    name: 'NwAccordion',
    node: h(NwAccordion, { items: [{ value: 'routing', label: 'Routing rules' }] }),
    marker: 'aria-expanded="false"',
  },
  {
    name: 'NwBreadcrumbs',
    node: h(NwBreadcrumbs, { items: [{ label: 'Workspace', href: '/' }, { label: 'Endpoints' }] }),
    marker: 'aria-current="page"',
  },
  { name: 'NwPagination', node: h(NwPagination, { total: 40 }), marker: 'aria-current="page"' },
  {
    name: 'NwTabs',
    node: h(
      NwTabs,
      { label: 'Endpoint views', tabs: [{ value: 'overview', label: 'Overview' }] },
      { overview: () => h('p', 'Overview contents') },
    ),
    marker: 'Overview contents</p>',
  },
  {
    name: 'NwNavbar',
    node: h(NwNavbar, { label: 'Showcase sections' }),
    marker: 'aria-label="Showcase sections"',
  },
  {
    name: 'NwSidenav',
    node: h(NwSidenav, {
      label: 'Workspace routes',
      items: [{ href: '/', label: 'Home', current: true }],
    }),
    marker: 'aria-current="page"',
  },
  {
    name: 'NwSteps',
    node: h(NwSteps, { items: ['Select', 'Confirm'], current: 1 }),
    marker: 'aria-current="step"',
  },
] as const)('renders $name on the server', async ({ node, marker }) => {
  const html = await renderFamily(() => node)

  expect(html).toContain(marker)
})
