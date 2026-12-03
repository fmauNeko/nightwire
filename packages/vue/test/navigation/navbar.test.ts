import { defineComponent, h } from 'vue'
import { expect, test } from 'vitest'
import { page } from 'vitest/browser'
import {
  NwNavbar,
  NwNavbarActions,
  NwNavbarBrand,
  NwNavbarLink,
} from '../../src/components/navigation/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

const Fixture = defineComponent({
  setup: () => () =>
    h(
      NwNavbar,
      { label: 'Console' },
      {
        brand: () => h(NwNavbarBrand, { href: '/' }, () => 'Relay'),
        default: () => [
          h(NwNavbarLink, { href: '/endpoints', current: true }, () => 'Endpoints'),
          h(NwNavbarLink, { href: '/audit' }, () => 'Audit'),
        ],
        actions: () => h(NwNavbarActions, {}, () => h('button', { type: 'button' }, 'Sign out')),
      },
    ),
})

test('navbar is a named landmark that marks the current link', async () => {
  await renderWithProvider(Fixture)
  const nav = page.getByRole('navigation', { name: 'Console' })
  await expect.element(nav.getByRole('link', { name: 'Relay' })).toHaveAttribute('href', '/')
  await expect
    .element(nav.getByRole('link', { name: 'Endpoints' }))
    .toHaveAttribute('aria-current', 'page')
  await expect.element(nav.getByRole('link', { name: 'Audit' })).not.toHaveAttribute('aria-current')
  await expect.element(nav.getByRole('button', { name: 'Sign out' })).toBeVisible()
})

test('navbar has no axe violations', async () => {
  const screen = await renderWithProvider(Fixture)
  await expectNoAxeViolations(screen.container)
})
