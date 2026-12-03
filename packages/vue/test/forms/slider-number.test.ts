import { defineComponent, h, ref } from 'vue'
import { expect, test } from 'vitest'
import { userEvent } from 'vitest/browser'
import { NwNumberField, NwSlider } from '../../src/components/forms/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

test.each([
  { key: '{ArrowRight}', value: 41 },
  { key: '{Home}', value: 0 },
  { key: '{End}', value: 100 },
])('slider handles $key and updates the model', async ({ key, value }) => {
  const model = ref<number[] | undefined>([40])
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(NwSlider, {
          modelValue: model.value,
          'onUpdate:modelValue': (next: number[] | undefined) => {
            model.value = next
          },
          thumbLabels: ['Alert level'],
        }),
    ),
  )
  await userEvent.tab()
  await userEvent.keyboard(key)
  expect(model.value).toEqual([value])
  await expect
    .element(screen.getByRole('slider', { name: 'Alert level' }))
    .toHaveAttribute('aria-valuenow', String(value))
})

test('arrow keys move the focused range thumb only', async () => {
  const screen = await renderWithProvider(SliderRange)
  await screen.getByRole('slider', { name: 'Minimum' }).element().focus()
  await userEvent.keyboard('{ArrowRight}')
  await expect
    .element(screen.getByRole('slider', { name: 'Minimum' }))
    .toHaveAttribute('aria-valuenow', '21')
  await expect
    .element(screen.getByRole('slider', { name: 'Maximum' }))
    .toHaveAttribute('aria-valuenow', '80')
  await expectNoAxeViolations(screen.container)
})

const SliderRange = defineComponent(() => {
  const range = ref<number[] | undefined>([20, 80])
  return () =>
    h(NwSlider, {
      modelValue: range.value,
      'onUpdate:modelValue': (next: number[] | undefined) => {
        range.value = next
      },
      thumbLabels: ['Minimum', 'Maximum'],
    })
})

test('label names a single thumb and numbers range thumbs', async () => {
  const screen = await renderWithProvider(
    defineComponent(() => () => [
      h(NwSlider, { label: 'Volume', defaultValue: [30] }),
      h(NwSlider, { label: 'Window', defaultValue: [10, 90] }),
    ]),
  )
  await expect.element(screen.getByRole('slider', { name: 'Volume' })).toBeVisible()
  await expect.element(screen.getByRole('slider', { name: 'Window 2' })).toBeVisible()
})

test('disabled vertical slider removes thumbs from tab order', async () => {
  const screen = await renderWithProvider(NwSlider, {
    props: { disabled: true, orientation: 'vertical', defaultValue: [30], label: 'Gain' },
  })
  await expect.element(screen.getByRole('slider')).toHaveAttribute('aria-orientation', 'vertical')
  expect(screen.getByRole('slider').element().getAttribute('tabindex')).not.toBe('0')
})

test('number field default composition increments and round trips values', async () => {
  const value = ref<number | undefined>(3)
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(NwNumberField, {
          modelValue: value.value,
          'onUpdate:modelValue': (next: number | undefined) => {
            value.value = next
          },
          label: 'Replicas',
          min: 1,
          max: 10,
        }),
    ),
  )
  await userEvent.click(screen.getByRole('button', { name: 'Increase' }))
  expect(value.value).toBe(4)
  value.value = 8
  await expect.element(screen.getByRole('spinbutton', { name: 'Replicas' })).toHaveValue('8')
  await expectNoAxeViolations(screen.container)
})

test.each([
  { key: '{Home}', expected: '1' },
  { key: '{End}', expected: '10' },
  { key: '{ArrowUp}', expected: '4' },
  { key: '{ArrowDown}', expected: '2' },
])('number field supports $key', async ({ key, expected }) => {
  const screen = await renderWithProvider(NwNumberField, {
    props: { defaultValue: 3, min: 1, max: 10, label: 'Replicas' },
  })
  await userEvent.click(screen.getByRole('spinbutton'))
  await userEvent.keyboard(key)
  await expect.element(screen.getByRole('spinbutton')).toHaveValue(expected)
})
