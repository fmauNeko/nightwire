import { expect, test, vi } from 'vitest'
import { NwFlavorSelect, type useFlavor } from '../../src/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

test('inherits its initial selection and emits the native select choice', async () => {
  // Typed as useFlavor's setFlavor, so the payload type must be a flavor, never undefined.
  const update = vi.fn<ReturnType<typeof useFlavor>['setFlavor']>()
  const screen = await renderWithProvider(NwFlavorSelect, {
    props: { label: 'Preview flavor', 'onUpdate:modelValue': update },
    provider: { flavor: 'twilight' },
  })
  const select = screen.getByRole('combobox', { name: 'Preview flavor' })
  await expect.element(select).toHaveValue('twilight')
  await expect.element(select.getByRole('option', { name: 'Lumen' })).toBeInTheDocument()

  await select.selectOptions('lumen')

  expect(update).toHaveBeenCalledExactlyOnceWith('lumen')
  await expectNoAxeViolations(screen.container)
})

test('the explicit model takes precedence over the scope and disabled reaches the native control', async () => {
  const screen = await renderWithProvider(NwFlavorSelect, {
    props: { modelValue: 'abyss', disabled: true },
    provider: { flavor: 'lumen' },
  })

  const select = screen.getByRole('combobox', { name: 'Flavor' })
  await expect.element(select).toHaveValue('abyss')
  await expect.element(select).toBeDisabled()
})
