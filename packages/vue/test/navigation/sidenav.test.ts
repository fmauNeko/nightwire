import { defineComponent, h } from 'vue'
import { expect, test } from 'vitest'
import { page } from 'vitest/browser'
import {
  NwSidenav,
  NwSidenavGroup,
  NwSidenavItem,
  NwSidenavLink,
  NwSidenavList,
} from '../../src/components/navigation/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

const Fixture = defineComponent({
  setup: () => () =>
    h(NwSidenav, { label: 'Workspace routes' }, () => [
      h(NwSidenavGroup, { label: 'Traffic' }, () =>
        h(NwSidenavList, {}, () => [
          h(NwSidenavItem, {}, () =>
            h(NwSidenavLink, { href: '#routes', current: true }, () => 'Routes'),
          ),
          h(NwSidenavItem, {}, () => h(NwSidenavLink, { href: '#limits' }, () => 'Rate limits')),
        ]),
      ),
    ]),
})

test('sidenav groups are named by their heading and mark the current link', async () => {
  await renderWithProvider(Fixture)
  const group = page.getByRole('group', { name: 'Traffic' })
  await expect
    .element(group.getByRole('link', { name: 'Routes' }))
    .toHaveAttribute('aria-current', 'page')
  await expect.element(group.getByRole('listitem')).toHaveLength(2)
})

test('sidenav items render a list of links', async () => {
  await renderWithProvider(NwSidenav, {
    props: {
      label: 'Library',
      items: [
        { href: '#actions', label: 'Controls' },
        { href: '#navigation', label: 'Wayfinding', current: true },
      ],
    },
  })
  const nav = page.getByRole('navigation', { name: 'Library' })
  await expect.element(nav.getByRole('listitem')).toHaveLength(2)
  await expect
    .element(nav.getByRole('link', { name: 'Wayfinding' }))
    .toHaveAttribute('aria-current', 'page')
})

test('sidenav has no axe violations', async () => {
  const screen = await renderWithProvider(Fixture)
  await expectNoAxeViolations(screen.container)
})
