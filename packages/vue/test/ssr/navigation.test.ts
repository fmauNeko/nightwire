import { expect, test } from 'vitest'
import { h } from 'vue'
import {
  NwAccordion,
  NwAccordionContent,
  NwAccordionItem,
  NwAccordionTrigger,
  NwBreadcrumb,
  NwBreadcrumbEllipsis,
  NwBreadcrumbItem,
  NwBreadcrumbLink,
  NwBreadcrumbList,
  NwBreadcrumbPage,
  NwBreadcrumbSeparator,
  NwCollapsible,
  NwCollapsibleContent,
  NwCollapsibleTrigger,
  NwNavbar,
  NwNavbarActions,
  NwNavbarBrand,
  NwNavbarLink,
  NwNavigationMenu,
  NwNavigationMenuContent,
  NwNavigationMenuIndicator,
  NwNavigationMenuItem,
  NwNavigationMenuLink,
  NwNavigationMenuList,
  NwNavigationMenuSub,
  NwNavigationMenuTrigger,
  NwNavigationMenuViewport,
  NwPagination,
  NwPaginationEllipsis,
  NwPaginationFirst,
  NwPaginationLast,
  NwPaginationList,
  NwPaginationListItem,
  NwPaginationNext,
  NwPaginationPrev,
  NwScrollArea,
  NwScrollAreaCorner,
  NwScrollAreaScrollbar,
  NwScrollAreaThumb,
  NwScrollAreaViewport,
  NwSidenav,
  NwSidenavGroup,
  NwSidenavItem,
  NwSidenavLink,
  NwSidenavList,
  NwSplitterGroup,
  NwSplitterPanel,
  NwSplitterResizeHandle,
  NwStepper,
  NwStepperDescription,
  NwStepperIndicator,
  NwStepperItem,
  NwStepperSeparator,
  NwStepperTitle,
  NwStepperTrigger,
  NwTabs,
  NwTabsContent,
  NwTabsIndicator,
  NwTabsList,
  NwTabsTrigger,
} from '../../src/components/navigation/index.js'
import TreeFixture from '../navigation/fixtures/TreeFixture.vue'
import { renderFamily } from './helpers.js'

test.for([
  {
    name: 'NwAccordion',
    node: h(NwAccordion, { type: 'single', defaultValue: 'routing' }, () =>
      h(NwAccordionItem, { value: 'routing' }, () => [
        h(NwAccordionTrigger, {}, () => 'Routing rules'),
        h(NwAccordionContent, {}, () => 'Lowest latency wins'),
      ]),
    ),
    markers: ['aria-expanded="true"', 'Lowest latency wins'],
  },
  {
    name: 'NwAccordion items',
    node: h(NwAccordion, { items: [{ value: 'routing', label: 'Routing rules' }] }),
    markers: ['aria-expanded="false"', 'Routing rules'],
  },
  {
    name: 'NwBreadcrumb',
    node: h(NwBreadcrumb, {}, () =>
      h(NwBreadcrumbList, {}, () => [
        h(NwBreadcrumbItem, {}, () => h(NwBreadcrumbLink, { href: '/' }, () => 'Workspace')),
        h(NwBreadcrumbSeparator),
        h(NwBreadcrumbItem, {}, () => h(NwBreadcrumbEllipsis)),
        h(NwBreadcrumbSeparator),
        h(NwBreadcrumbItem, {}, () => h(NwBreadcrumbPage, {}, () => 'Endpoints')),
      ]),
    ),
    markers: ['aria-label="Breadcrumb"', 'aria-current="page"', 'More pages'],
  },
  {
    name: 'NwBreadcrumb items',
    node: h(NwBreadcrumb, { items: [{ label: 'Workspace', href: '/' }, { label: 'Endpoints' }] }),
    markers: ['href="/"', 'aria-current="page"'],
  },
  {
    name: 'NwCollapsible',
    node: h(NwCollapsible, { defaultOpen: true }, () => [
      h(NwCollapsibleTrigger, {}, () => 'Advanced'),
      h(NwCollapsibleContent, {}, () => 'Retry budget'),
    ]),
    markers: ['aria-expanded="true"', 'Retry budget'],
  },
  {
    name: 'NwNavigationMenu',
    node: h(NwNavigationMenu, { 'aria-label': 'Workspace' }, () => [
      h(NwNavigationMenuList, {}, () => [
        h(NwNavigationMenuItem, { value: 'regions' }, () => [
          h(NwNavigationMenuTrigger, {}, () => 'Regions'),
          h(NwNavigationMenuContent, {}, () =>
            h(NwNavigationMenuSub, {}, () =>
              h(NwNavigationMenuLink, { href: '#north' }, () => 'North relay'),
            ),
          ),
        ]),
        h(NwNavigationMenuItem, {}, () =>
          h(NwNavigationMenuLink, { href: '#docs', active: true }, () => 'Docs'),
        ),
        h(NwNavigationMenuIndicator),
      ]),
      h(NwNavigationMenuViewport),
    ]),
    markers: ['aria-label="Workspace"', 'aria-expanded="false"', 'aria-current="page"'],
  },
  {
    name: 'NwPagination',
    node: h(NwPagination, { total: 100, itemsPerPage: 10 }, () =>
      h(NwPaginationList, {}, () => [
        h(NwPaginationFirst),
        h(NwPaginationPrev),
        h(NwPaginationListItem, { value: 1 }),
        h(NwPaginationEllipsis),
        h(NwPaginationNext),
        h(NwPaginationLast),
      ]),
    ),
    markers: ['aria-label="Pagination"', 'aria-current="page"', 'aria-label="Last page"'],
  },
  {
    name: 'NwPagination default composition',
    node: h(NwPagination, { total: 40, label: 'Audit pages' }),
    markers: ['aria-label="Audit pages"', 'aria-label="First page"', 'aria-label="Page 4"'],
  },
  {
    name: 'NwScrollArea',
    node: h(NwScrollArea, { type: 'always' }, () => [
      h(NwScrollAreaViewport, { 'aria-label': 'Request log', role: 'region' }, () => 'Requests'),
      h(NwScrollAreaScrollbar, {}, () => h(NwScrollAreaThumb)),
      h(NwScrollAreaCorner),
    ]),
    markers: ['aria-label="Request log"', 'Requests'],
  },
  {
    name: 'NwSplitterGroup',
    node: h(NwSplitterGroup, { direction: 'horizontal' }, () => [
      h(NwSplitterPanel, { defaultSize: 40 }, () => 'Routes'),
      h(NwSplitterResizeHandle),
      h(NwSplitterPanel, { defaultSize: 60 }, () => 'Inspector'),
    ]),
    markers: ['role="separator"', 'aria-label="Resize panels"', 'Inspector'],
  },
  {
    name: 'NwStepper',
    node: h(NwStepper, { defaultValue: 1 }, () =>
      h(NwStepperItem, { step: 1 }, () => [
        h(NwStepperTrigger, {}, () => [
          h(NwStepperIndicator),
          h(NwStepperTitle, { as: 'span' }, () => 'Select endpoint'),
        ]),
        h(NwStepperDescription, {}, () => 'Pick a relay'),
        h(NwStepperSeparator),
      ]),
    ),
    markers: ['data-state="active"', 'Select endpoint', 'Pick a relay'],
  },
  {
    name: 'NwStepper items',
    node: h(NwStepper, { defaultValue: 2, items: ['Select', 'Confirm'] }),
    markers: ['data-state="completed"', 'Completed:', 'Confirm'],
  },
  {
    name: 'NwTabs',
    node: h(NwTabs, { defaultValue: 'overview' }, () => [
      h(NwTabsList, { 'aria-label': 'Endpoint views' }, () => [
        h(NwTabsTrigger, { value: 'overview' }, () => 'Overview'),
        h(NwTabsIndicator),
      ]),
      h(NwTabsContent, { value: 'overview' }, () => h('p', 'Overview contents')),
    ]),
    markers: ['role="tablist"', 'aria-selected="true"', 'Overview contents</p>'],
  },
  {
    name: 'NwTabs items',
    node: h(
      NwTabs,
      { label: 'Endpoint views', items: [{ value: 'overview', label: 'Overview' }] },
      { overview: () => h('p', 'Overview contents') },
    ),
    markers: ['aria-label="Endpoint views"', 'Overview contents</p>'],
  },
  {
    name: 'NwTree',
    node: h(TreeFixture),
    markers: ['role="tree"', 'role="treeitem"', 'Archive'],
  },
  {
    name: 'NwNavbar',
    node: h(
      NwNavbar,
      { label: 'Showcase sections' },
      {
        brand: () => h(NwNavbarBrand, { href: '/' }, () => 'Relay'),
        default: () => h(NwNavbarLink, { href: '/endpoints', current: true }, () => 'Endpoints'),
        actions: () => h(NwNavbarActions, {}, () => 'Signed in'),
      },
    ),
    markers: ['aria-label="Showcase sections"', 'aria-current="page"', 'Signed in'],
  },
  {
    name: 'NwSidenav',
    node: h(NwSidenav, { label: 'Workspace routes' }, () =>
      h(NwSidenavGroup, { label: 'Traffic' }, () =>
        h(NwSidenavList, {}, () =>
          h(NwSidenavItem, {}, () =>
            h(NwSidenavLink, { href: '/', current: true }, () => 'Routes'),
          ),
        ),
      ),
    ),
    markers: ['role="group"', 'aria-current="page"', 'Traffic'],
  },
  {
    name: 'NwSidenav items',
    node: h(NwSidenav, {
      label: 'Workspace routes',
      items: [{ href: '/', label: 'Home', current: true }],
    }),
    markers: ['aria-label="Workspace routes"', 'aria-current="page"'],
  },
] as const)('renders $name on the server', async ({ node, markers }) => {
  const html = await renderFamily(() => node)

  for (const marker of markers) expect(html).toContain(marker)
})
