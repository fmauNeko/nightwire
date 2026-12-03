import { defineComponent, h } from 'vue'
import { expect, test } from 'vitest'
import { page } from 'vitest/browser'
import {
  NwBreadcrumb,
  NwBreadcrumbEllipsis,
  NwBreadcrumbItem,
  NwBreadcrumbLink,
  NwBreadcrumbList,
  NwBreadcrumbPage,
  NwBreadcrumbSeparator,
} from '../../src/components/navigation/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

const Fixture = defineComponent({
  setup: () => () =>
    h(NwBreadcrumb, {}, () =>
      h(NwBreadcrumbList, {}, () => [
        h(NwBreadcrumbItem, {}, () => h(NwBreadcrumbLink, { href: '/' }, () => 'Workspace')),
        h(NwBreadcrumbSeparator),
        h(NwBreadcrumbItem, {}, () => h(NwBreadcrumbEllipsis)),
        h(NwBreadcrumbSeparator),
        h(NwBreadcrumbItem, {}, () => h(NwBreadcrumbPage, {}, () => 'Endpoints')),
      ]),
    ),
})

test('breadcrumb provides a named navigation landmark and current page', async () => {
  const screen = await renderWithProvider(Fixture)
  await expect.element(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible()
  await expect.element(page.getByRole('link', { name: 'Workspace' })).toHaveAttribute('href', '/')
  expect(screen.container.querySelector('[aria-current="page"]')?.textContent).toBe('Endpoints')
  expect(
    screen.container.querySelectorAll('li[role="presentation"][aria-hidden="true"]'),
  ).toHaveLength(2)
})

test('breadcrumb items render the trail with the last entry as the page', async () => {
  const screen = await renderWithProvider(NwBreadcrumb, {
    props: {
      label: 'Location',
      items: [{ label: 'Workspace', href: '/' }, { label: 'Region' }, { label: 'Endpoints' }],
    },
  })
  const trail = page.getByRole('navigation', { name: 'Location' })
  await expect.element(trail.getByRole('link')).toHaveTextContent('Workspace')
  expect(screen.container.querySelector('[aria-current="page"]')?.textContent).toBe('Endpoints')
  expect(screen.container.querySelectorAll('li[aria-hidden="true"]')).toHaveLength(2)
})

test('breadcrumb has no axe violations', async () => {
  const screen = await renderWithProvider(Fixture)
  await expectNoAxeViolations(screen.container)
})
