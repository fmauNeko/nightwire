import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import App from '../dev/App.vue'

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

test('sorting by latency updates both row order and the header state', async () => {
  const screen = await render(App)
  const table = screen.getByRole('table', { name: 'Observed latency' })
  const header = table.getByRole('columnheader', { name: 'Latency (ms)' })

  await header.getByRole('button').click()

  await expect.element(header).toHaveAttribute('aria-sort', 'ascending')
  await expect
    .element(table.getByRole('row').nth(1).getByRole('cell').first())
    .toHaveTextContent('Arc')
})

test('the date picker commits a date through the calendar grid', async () => {
  const screen = await render(App)
  await screen.getByRole('button', { name: 'Open calendar' }).click()
  const calendar = page.getByRole('dialog', { name: 'Open calendar' })
  await expect.element(calendar.getByRole('application')).toBeVisible()

  await calendar.getByRole('button', { name: /December 13, 2026/ }).click()

  await expect.element(calendar).not.toBeInTheDocument()
  await expect
    .element(
      screen.getByRole('group', { name: 'Maintenance date' }).getByText('13', { exact: true }),
    )
    .toBeVisible()
})
