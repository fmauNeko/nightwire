import { expect, test } from 'vitest'
import { page } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import App from '../../dev/App.vue'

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
