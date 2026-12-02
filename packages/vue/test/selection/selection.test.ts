import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import App from '../../dev/App.vue'

test('the select changes the routing zone with arrows and Enter', async () => {
  const screen = await render(App)
  const select = screen.getByRole('combobox', { name: 'Routing zone', exact: true })
  await select.element().focus()
  await userEvent.keyboard('{Enter}')
  await expect.element(page.getByRole('option', { name: 'Arc' })).toHaveFocus()
  await expect.element(page.getByRole('option', { name: 'Ice' })).toHaveAttribute('data-disabled')

  await userEvent.keyboard('{ArrowDown}')
  await expect.element(page.getByRole('option', { name: 'Circuit' })).toHaveFocus()
  await userEvent.keyboard('{Enter}')

  await expect.element(select).toHaveTextContent('Circuit')
})

test('the combobox matches display labels and picks a result by keyboard', async () => {
  const screen = await render(App)
  const combobox = screen.getByRole('combobox', { name: 'Find a zone' })
  await combobox.fill('Cir')
  const results = page.getByRole('listbox').filter({
    has: page.getByRole('option', { name: 'Circuit', exact: true }),
  })
  await expect.element(results).toBeVisible()
  await expect.element(results.getByRole('option', { name: 'Arc' })).not.toBeInTheDocument()

  await userEvent.keyboard('{ArrowDown}{Enter}')

  await expect.element(combobox).toHaveValue('Circuit')
  await expect.element(combobox).toHaveAttribute('aria-expanded', 'false')
})
