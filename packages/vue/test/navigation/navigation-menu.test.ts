import { defineComponent, h } from 'vue'
import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import {
  NwNavigationMenu,
  NwNavigationMenuContent,
  NwNavigationMenuIndicator,
  NwNavigationMenuItem,
  NwNavigationMenuLink,
  NwNavigationMenuList,
  NwNavigationMenuTrigger,
  NwNavigationMenuViewport,
} from '../../src/components/navigation/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

const Fixture = defineComponent({
  setup: () => () =>
    h(NwNavigationMenu, { delayDuration: 0, 'aria-label': 'Workspace' }, () => [
      h(NwNavigationMenuList, {}, () => [
        h(NwNavigationMenuItem, { value: 'regions' }, () => [
          h(NwNavigationMenuTrigger, {}, () => 'Regions'),
          h(NwNavigationMenuContent, {}, () =>
            h(NwNavigationMenuLink, { href: '#north' }, () => 'North relay'),
          ),
        ]),
        h(NwNavigationMenuIndicator),
      ]),
      h(NwNavigationMenuViewport),
    ]),
})

test('navigation menu opens by keyboard and Escape returns focus', async () => {
  await renderWithProvider(Fixture)
  await userEvent.tab()
  await userEvent.keyboard('{Enter}')
  await expect.element(page.getByRole('link', { name: 'North relay' })).toBeVisible()
  await userEvent.keyboard('{ArrowDown}')
  await expect.element(page.getByRole('link', { name: 'North relay' })).toHaveFocus()
  await userEvent.keyboard('{Escape}')
  await expect.element(page.getByRole('button', { name: 'Regions' })).toHaveFocus()
  await expect
    .element(page.getByRole('button', { name: 'Regions' }))
    .toHaveAttribute('aria-expanded', 'false')
})

test('navigation menu opens on pointer hover', async () => {
  await renderWithProvider(Fixture)
  await userEvent.hover(page.getByRole('button', { name: 'Regions' }))
  await expect.element(page.getByRole('link', { name: 'North relay' })).toBeVisible()
})

test('open navigation menu has no axe violations', async () => {
  const screen = await renderWithProvider(Fixture)
  await userEvent.tab()
  await userEvent.keyboard('{Enter}')
  await expect.element(page.getByRole('link', { name: 'North relay' })).toBeVisible()
  await expectNoAxeViolations(screen.container)
})
