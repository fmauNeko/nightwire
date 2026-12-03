import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'
import SheetFixture from './fixtures/SheetFixture.vue'
import { animationsSettled, box } from './utils.js'

const trigger = () => page.getByRole('button', { name: 'Open filters' })
const sheet = () => page.getByRole('dialog', { name: 'Filters' })

test.each([
  ['right', 'right', 1280],
  ['left', 'left', 0],
  ['top', 'top', 0],
  ['bottom', 'bottom', 900],
] as const)('side %s attaches the sheet to the %s edge', async (side, edge, position) => {
  await page.viewport(1280, 900)
  await renderWithProvider(SheetFixture, { props: { side } })
  await userEvent.click(trigger())
  await expect.element(sheet()).toBeVisible()
  await expect.poll(() => box(sheet().element())[edge]).toBe(position)
})

test('Escape closes the sheet and returns focus to the trigger', async () => {
  await renderWithProvider(SheetFixture)
  await userEvent.click(trigger())
  await expect.element(sheet()).toHaveAccessibleDescription('Region, status and owner.')
  await userEvent.keyboard('{Escape}')
  await expect.element(sheet()).not.toBeInTheDocument()
  await expect.element(trigger()).toHaveFocus()
})

test('the labelled close button closes the sheet', async () => {
  await renderWithProvider(SheetFixture, { props: { closeLabel: 'Close filters' } })
  await userEvent.click(trigger())
  await userEvent.click(page.getByRole('button', { name: 'Close filters' }))
  await expect.element(sheet()).not.toBeInTheDocument()
})

test('the sheet close part closes the sheet', async () => {
  await renderWithProvider(SheetFixture)
  await userEvent.click(trigger())
  await userEvent.click(page.getByRole('button', { name: 'Apply' }))
  await expect.element(sheet()).not.toBeInTheDocument()
})

test('open sheet has no axe violations', async () => {
  await renderWithProvider(SheetFixture)
  await userEvent.click(trigger())
  await expect.element(sheet()).toBeVisible()
  await animationsSettled()
  await expectNoAxeViolations(document.body)
})
