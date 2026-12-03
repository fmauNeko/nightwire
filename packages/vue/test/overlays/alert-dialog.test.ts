import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'
import AlertDialogFixture from './fixtures/AlertDialogFixture.vue'
import { animationsSettled } from './utils.js'

const trigger = () => page.getByRole('button', { name: 'Revoke key' })
const alertDialog = () => page.getByRole('alertdialog', { name: 'Revoke access key?' })

test('alert dialog exposes the alertdialog role with a description and focuses Cancel', async () => {
  await renderWithProvider(AlertDialogFixture)
  await userEvent.click(trigger())
  await expect.element(alertDialog()).toBeVisible()
  await expect
    .element(alertDialog())
    .toHaveAccessibleDescription('Every client that uses this key loses access at once.')
  await expect.element(page.getByRole('button', { name: 'Keep key' })).toHaveFocus()
})

test('pointer down outside keeps the alert dialog open; Escape closes it and restores focus', async () => {
  await renderWithProvider(AlertDialogFixture)
  await userEvent.click(trigger())
  await expect.element(alertDialog()).toBeVisible()
  await userEvent.click(page.elementLocator(document.body), { position: { x: 4, y: 4 } })
  await expect.element(alertDialog()).toBeVisible()
  await userEvent.keyboard('{Escape}')
  await expect.element(alertDialog()).not.toBeInTheDocument()
  await expect.element(trigger()).toHaveFocus()
})

test('the action runs its handler and closes the alert dialog', async () => {
  await renderWithProvider(AlertDialogFixture)
  await userEvent.click(trigger())
  await userEvent.click(page.getByRole('button', { name: 'Revoke', exact: true }))
  await expect.element(alertDialog()).not.toBeInTheDocument()
  await expect.element(page.getByRole('status', { name: 'Key state' })).toHaveTextContent('revoked')
})

test('open alert dialog has no axe violations', async () => {
  await renderWithProvider(AlertDialogFixture)
  await userEvent.click(trigger())
  await expect.element(alertDialog()).toBeVisible()
  await animationsSettled()
  await expectNoAxeViolations(document.body)
})
