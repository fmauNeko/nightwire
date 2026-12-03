import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'
import PopoverFixture from './fixtures/PopoverFixture.vue'
import { animationsSettled, box } from './utils.js'

const trigger = () => page.getByRole('button', { name: 'Relay address' })
const popover = () => page.getByRole('dialog', { name: 'Relay address' })

test('clicking the trigger opens the popover, expands the trigger and focuses the content', async () => {
  await renderWithProvider(PopoverFixture)
  await userEvent.click(trigger())
  await expect.element(popover()).toBeVisible()
  await expect.element(trigger()).toHaveAttribute('aria-expanded', 'true')
  await expect.element(page.getByRole('textbox', { name: 'Port' })).toHaveFocus()
})

test('Escape closes the popover and returns focus to the trigger', async () => {
  await renderWithProvider(PopoverFixture)
  await userEvent.click(trigger())
  await expect.element(popover()).toBeVisible()
  await userEvent.keyboard('{Escape}')
  await expect.element(popover()).not.toBeInTheDocument()
  await expect.element(trigger()).toHaveFocus()
})

test('side and sideOffset are forwarded to position the popover above its trigger', async () => {
  await renderWithProvider(PopoverFixture, { props: { side: 'top', sideOffset: 12 } })
  await userEvent.click(trigger())
  await expect.element(popover()).toBeVisible()
  await expect.poll(() => box(trigger().element()).top - box(popover().element()).bottom).toBe(12)
})

test('the popover close part closes the popover', async () => {
  await renderWithProvider(PopoverFixture)
  await userEvent.click(trigger())
  await userEvent.click(page.getByRole('button', { name: 'Done' }))
  await expect.element(popover()).not.toBeInTheDocument()
})

test('showClose adds a labelled icon close button', async () => {
  await renderWithProvider(PopoverFixture, { props: { showClose: true } })
  await userEvent.click(trigger())
  await userEvent.click(page.getByRole('button', { name: 'Close' }))
  await expect.element(popover()).not.toBeInTheDocument()
})

test('open popover with its arrow has no axe violations', async () => {
  await renderWithProvider(PopoverFixture, { props: { arrow: true } })
  await userEvent.click(trigger())
  await expect.element(popover()).toBeVisible()
  await animationsSettled()
  await expectNoAxeViolations(document.body)
})
