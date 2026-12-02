import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import App from '../../dev/App.vue'

test('Escape dismisses the described dialog and restores trigger focus', async () => {
  const screen = await render(App)
  const trigger = screen.getByRole('button', { name: 'Open dialog' })
  await trigger.click()
  const dialog = page.getByRole('dialog', { name: 'Endpoint details' })
  await expect.element(dialog).toHaveAccessibleDescription('Inspect the selected endpoint.')

  await userEvent.keyboard('{Escape}')

  await expect.element(dialog).not.toBeInTheDocument()
  await expect.element(trigger).toHaveFocus()
})

test('the drawer keeps the active flavor in its portalled content', async () => {
  const screen = await render(App)
  await screen.getByLabelText('Flavor').selectOptions('lumen')

  await screen.getByRole('button', { name: 'Open drawer' }).click()

  await expect
    .element(page.getByRole('dialog', { name: 'Connection logs' }))
    .toHaveAttribute('data-flavor', 'lumen')
})

test('the command palette can invoke an action by matching a keyword', async () => {
  const screen = await render(App)
  await screen.getByRole('button', { name: 'Run command' }).click()
  const search = page.getByRole('combobox', { name: 'Search commands' })
  await search.fill('shell')
  await expect.element(page.getByRole('option', { name: 'Open terminal' })).toBeVisible()

  await userEvent.keyboard('{ArrowDown}{Enter}')

  await expect
    .element(page.getByRole('dialog', { name: 'Command palette' }))
    .not.toBeInTheDocument()
  await expect.element(page.getByRole('button', { name: 'Dismiss notification' })).toBeVisible()
})

test('the menu opens with the keyboard and activates the arrowed-to action', async () => {
  const screen = await render(App)
  const trigger = screen.getByRole('button', { name: 'Endpoint actions' })
  await trigger.element().focus()
  await userEvent.keyboard('{ArrowDown}')
  await expect.element(page.getByRole('menuitem', { name: 'Copy address' })).toHaveFocus()

  await userEvent.keyboard('{ArrowDown}{Enter}')

  await expect.element(screen.getByText('Selected: export')).toBeVisible()
  await expect.element(trigger).toHaveFocus()
})
