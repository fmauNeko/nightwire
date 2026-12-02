import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import App from '../dev/App.vue'

test('a visibly invalid field exposes the error as its accessible description', async () => {
  const screen = await render(App)
  const notes = screen.getByRole('textbox', { name: 'Notes' })
  await expect.element(notes).toHaveAttribute('aria-invalid', 'true')
  await expect
    .element(notes)
    .toHaveAccessibleDescription('Enter a reason for changing this endpoint.')
})

test('choosing a color swatch updates the editable color value', async () => {
  const screen = await render(App)
  const presets = screen.getByRole('listbox', { name: 'Marker color presets' })

  await presets.getByRole('option', { name: 'Matrix' }).click()

  await expect.element(screen.getByRole('textbox', { name: 'Marker color' })).toHaveValue('#4af374')
})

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
