import { expect, test } from 'vitest'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import App from '../../dev/App.vue'

test('a visibly invalid field exposes the error as its accessible description', async () => {
  const screen = await render(App)
  const notes = screen.getByRole('textbox', { name: 'Notes' })
  await expect.element(notes).toHaveAttribute('aria-invalid', 'true')
  await expect
    .element(notes)
    .toHaveAccessibleDescription('Enter a reason for changing this endpoint.')
})

test('Space operates the switch and exposes the checked state', async () => {
  const screen = await render(App)
  const control = screen.getByRole('switch', { name: 'Automatic retry' })
  await control.element().focus()

  await userEvent.keyboard(' ')

  await expect.element(control).toBeChecked()
})

test('arrow keys change the focused range thumb without changing the other value', async () => {
  const screen = await render(App)
  const minimum = screen.getByRole('slider', { name: 'Minimum alert level' })
  await minimum.element().focus()

  await userEvent.keyboard('{ArrowRight}')

  await expect.element(minimum).toHaveAttribute('aria-valuenow', '21')
  await expect
    .element(screen.getByRole('slider', { name: 'Maximum alert level' }))
    .toHaveAttribute('aria-valuenow', '70')
})
