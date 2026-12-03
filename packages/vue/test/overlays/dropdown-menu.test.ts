import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'
import DropdownMenuFixture from './fixtures/DropdownMenuFixture.vue'
import { animationsSettled, portalledPopupAxe } from './utils.js'

const trigger = () => page.getByRole('button', { name: 'Node actions' })
const menu = () => page.getByRole('menu', { name: 'Node actions' })
const item = (name: string | RegExp) => page.getByRole('menuitem', { name })

async function openWithKeyboard(): Promise<void> {
  await userEvent.tab()
  await userEvent.keyboard('{Enter}')
  await expect.element(menu()).toBeVisible()
}

test('Enter on the trigger opens the menu and focuses the first item', async () => {
  await renderWithProvider(DropdownMenuFixture)
  await openWithKeyboard()
  await expect.element(item(/^Restart/)).toHaveFocus()
})

test('arrow keys skip disabled items and Enter selects the focused item', async () => {
  await renderWithProvider(DropdownMenuFixture)
  await openWithKeyboard()
  await userEvent.keyboard('{ArrowDown}')
  await expect.element(item('Open logs')).toHaveFocus()
  await userEvent.keyboard('{ArrowDown}')
  await expect.element(item('Share with')).toHaveFocus()
  await userEvent.keyboard('{ArrowUp}{Enter}')
  await expect.element(menu()).not.toBeInTheDocument()
  await expect.element(trigger()).toHaveFocus()
  await expect
    .element(page.getByRole('status', { name: 'Selected action' }))
    .toHaveTextContent('logs')
})

test('ArrowRight opens the submenu on its first item and ArrowLeft returns to the sub trigger', async () => {
  await renderWithProvider(DropdownMenuFixture)
  await openWithKeyboard()
  await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowRight}')
  await expect.element(page.getByRole('menu', { name: 'Share with' })).toBeVisible()
  await expect.element(item('Ops team')).toHaveFocus()
  await userEvent.keyboard('{ArrowLeft}')
  await expect.element(page.getByRole('menu', { name: 'Share with' })).not.toBeInTheDocument()
  await expect.element(item('Share with')).toHaveFocus()
})

test('a checkbox item toggles its v-model', async () => {
  await renderWithProvider(DropdownMenuFixture)
  await userEvent.click(trigger())
  await userEvent.click(page.getByRole('menuitemcheckbox', { name: 'Pin to dashboard' }))
  await expect.element(page.getByRole('status', { name: 'Pinned' })).toHaveTextContent('true')
  await userEvent.click(trigger())
  await expect
    .element(page.getByRole('menuitemcheckbox', { name: 'Pin to dashboard' }))
    .toHaveAttribute('aria-checked', 'true')
})

test('radio items update the radio group v-model', async () => {
  await renderWithProvider(DropdownMenuFixture)
  await userEvent.click(trigger())
  await userEvent.click(page.getByRole('menuitemradio', { name: 'West' }))
  await expect.element(page.getByRole('status', { name: 'Region' })).toHaveTextContent('west')
  await userEvent.click(trigger())
  await expect
    .element(page.getByRole('menuitemradio', { name: 'West' }))
    .toHaveAttribute('aria-checked', 'true')
  await expect
    .element(page.getByRole('menuitemradio', { name: 'East' }))
    .toHaveAttribute('aria-checked', 'false')
})

test('pointer down outside closes a pointer-opened menu', async () => {
  await renderWithProvider(DropdownMenuFixture)
  await userEvent.click(trigger())
  await expect.element(menu()).toBeVisible()
  await userEvent.click(page.elementLocator(document.body), {
    position: { x: 4, y: 4 },
    force: true,
  })
  await expect.element(menu()).not.toBeInTheDocument()
})

test('open menu and submenu have no axe violations', async () => {
  await renderWithProvider(DropdownMenuFixture)
  await openWithKeyboard()
  await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowRight}')
  await expect.element(item('Ops team')).toHaveFocus()
  await animationsSettled()
  await expectNoAxeViolations(document.body, portalledPopupAxe)
})
