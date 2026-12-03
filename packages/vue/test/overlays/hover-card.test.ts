import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'
import HoverCardFixture from './fixtures/HoverCardFixture.vue'
import { animationsSettled, portalledPopupAxe } from './utils.js'

const trigger = () => page.getByRole('link', { name: 'Arc relay' })
const card = () => page.getByText('Edge node in zone 4, 12 ms average latency.')

test('hovering the trigger opens the card and moving away closes it', async () => {
  await renderWithProvider(HoverCardFixture)
  await userEvent.hover(trigger())
  await expect.element(card()).toBeVisible()
  await userEvent.hover(page.getByText('Away from the card'))
  await expect.element(card()).not.toBeInTheDocument()
})

test('keyboard focus on the trigger opens the hover card', async () => {
  await renderWithProvider(HoverCardFixture)
  await userEvent.tab()
  await expect.element(trigger()).toHaveFocus()
  await expect.element(card()).toBeVisible()
})

test('open hover card has no axe violations', async () => {
  await renderWithProvider(HoverCardFixture)
  await userEvent.hover(trigger())
  await expect.element(card()).toBeVisible()
  await animationsSettled()
  await expectNoAxeViolations(document.body, portalledPopupAxe)
})
