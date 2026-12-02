import { expect, test } from 'vitest'
import { render } from 'vitest-browser-vue'
import App from '../../dev/App.vue'

test('choosing a color swatch updates the editable color value', async () => {
  const screen = await render(App)
  const presets = screen.getByRole('listbox', { name: 'Marker color presets' })

  await presets.getByRole('option', { name: 'Matrix' }).click()

  await expect.element(screen.getByRole('textbox', { name: 'Marker color' })).toHaveValue('#4af374')
})
