import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import App from '../dev/App.vue'

test('arrowing to another tab selects it and shows its labeled panel', async () => {
  const screen = await render(App)
  await screen.getByRole('tab', { name: 'Overview' }).element().focus()

  await userEvent.keyboard('{ArrowRight}')

  await expect
    .element(screen.getByRole('tab', { name: 'Details' }))
    .toHaveAttribute('aria-selected', 'true')
  await expect
    .element(screen.getByRole('tabpanel', { name: 'Details' }))
    .toHaveTextContent('Traffic is encrypted in transit.')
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

test('pagination marks the new current page', async () => {
  const screen = await render(App)
  const navigation = screen.getByRole('navigation', { name: 'Pagination' })

  await navigation.getByRole('button', { name: 'Next page' }).click()

  await expect
    .element(navigation.getByRole('button', { name: 'Page 2', exact: true }))
    .toHaveAttribute('aria-current', 'page')
})
