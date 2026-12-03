import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'
import MenubarFixture from './fixtures/MenubarFixture.vue'
import { animationsSettled, portalledPopupAxe } from './utils.js'

const item = (name: string | RegExp) => page.getByRole('menuitem', { name })
const menu = (name: string) => page.getByRole('menu', { name })

test('the menubar exposes menubar semantics and ArrowRight moves between its triggers', async () => {
  await renderWithProvider(MenubarFixture)
  await expect.element(page.getByRole('menubar')).toBeVisible()
  await userEvent.tab()
  await expect.element(item('File')).toHaveFocus()
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(item('View')).toHaveFocus()
})

test('Enter opens a menu on its first item and ArrowRight moves to the next menu', async () => {
  await renderWithProvider(MenubarFixture)
  await userEvent.tab()
  await userEvent.keyboard('{Enter}')
  await expect.element(menu('File')).toBeVisible()
  await expect.element(item(/^New route/)).toHaveFocus()
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(menu('View')).toBeVisible()
  await expect.element(menu('File')).not.toBeInTheDocument()
})

test('ArrowRight on a sub trigger opens the Recent submenu and ArrowLeft closes it', async () => {
  await renderWithProvider(MenubarFixture)
  await userEvent.tab()
  await userEvent.keyboard('{Enter}{ArrowDown}{ArrowDown}')
  await expect.element(item('Recent')).toHaveFocus()
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(item('Edge mesh')).toHaveFocus()
  await userEvent.keyboard('{ArrowLeft}')
  await expect.element(item('Edge mesh')).not.toBeInTheDocument()
  await expect.element(item('Recent')).toHaveFocus()
})

test('a checkbox item toggles its v-model', async () => {
  await renderWithProvider(MenubarFixture)
  await userEvent.click(item('View'))
  await userEvent.click(page.getByRole('menuitemcheckbox', { name: 'Show grid' }))
  await expect.element(page.getByRole('status', { name: 'Grid' })).toHaveTextContent('false')
})

test('a radio item updates the radio group v-model', async () => {
  await renderWithProvider(MenubarFixture)
  await userEvent.click(item('View'))
  await userEvent.click(page.getByRole('menuitemradio', { name: 'Abyss' }))
  await expect.element(page.getByRole('status', { name: 'Flavor' })).toHaveTextContent('abyss')
})

test('Escape closes the open menu and returns focus to its trigger', async () => {
  await renderWithProvider(MenubarFixture)
  await userEvent.tab()
  await userEvent.keyboard('{Enter}')
  await expect.element(menu('File')).toBeVisible()
  await userEvent.keyboard('{Escape}')
  await expect.element(menu('File')).not.toBeInTheDocument()
  await expect.element(item('File')).toHaveFocus()
})

test('open menubar menu has no axe violations', async () => {
  await renderWithProvider(MenubarFixture)
  await userEvent.click(item('View'))
  await expect.element(menu('View')).toBeVisible()
  await animationsSettled()
  await expectNoAxeViolations(document.body, portalledPopupAxe)
})
