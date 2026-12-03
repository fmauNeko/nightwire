import { defineComponent, h, ref } from 'vue'
import type { AcceptableValue } from 'reka-ui'
import { expect, test } from 'vitest'
import { userEvent } from 'vitest/browser'
import {
  NwCheckbox,
  NwCheckboxGroup,
  NwRadioGroup,
  NwRadioGroupItem,
  NwSwitch,
} from '../../src/components/forms/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

test('Space toggles a checkbox and updates v-model', async () => {
  const value = ref<boolean | 'indeterminate'>(false)
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(NwCheckbox, {
          modelValue: value.value,
          'onUpdate:modelValue': (next: boolean | 'indeterminate') => {
            value.value = next
          },
          'aria-label': 'Mirror traffic',
        }),
    ),
  )
  await userEvent.tab()
  await userEvent.keyboard(' ')
  expect(value.value).toBe(true)
  await expect.element(screen.getByRole('checkbox')).toBeChecked()
  value.value = false
  await expect.element(screen.getByRole('checkbox')).not.toBeChecked()
  await expectNoAxeViolations(screen.container)
})

test('checkbox exposes indeterminate as mixed', async () => {
  const screen = await renderWithProvider(NwCheckbox, {
    props: { defaultValue: 'indeterminate' },
    attrs: { 'aria-label': 'All endpoints' },
  })
  await expect.element(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'mixed')
  await userEvent.click(screen.getByRole('checkbox'))
  await expect.element(screen.getByRole('checkbox')).toBeChecked()
})

test('disabled checkbox cannot toggle', async () => {
  const screen = await renderWithProvider(NwCheckbox, {
    props: { disabled: true, invalid: true },
    attrs: { 'aria-label': 'Keep logs' },
  })
  await expect.element(screen.getByRole('checkbox')).toBeDisabled()
  await expect.element(screen.getByRole('checkbox')).toHaveAttribute('aria-invalid', 'true')
})

test('checkbox label prop names the box and toggles it on click', async () => {
  const screen = await renderWithProvider(NwCheckbox, { props: { label: 'Mirror traffic' } })
  await userEvent.click(screen.getByText('Mirror traffic'))
  await expect.element(screen.getByRole('checkbox', { name: 'Mirror traffic' })).toBeChecked()
  await expectNoAxeViolations(screen.container)
})

test('checkbox group round trips selected values', async () => {
  const value = ref<AcceptableValue[]>([])
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(
          NwCheckboxGroup,
          {
            modelValue: value.value,
            'onUpdate:modelValue': (next: AcceptableValue[]) => {
              value.value = next
            },
          },
          () => [
            h(NwCheckbox, { value: 'logs', label: 'Logs' }),
            h(NwCheckbox, { value: 'traces', label: 'Traces' }),
          ],
        ),
    ),
  )
  await userEvent.click(screen.getByRole('checkbox', { name: 'Traces' }))
  expect(value.value).toEqual(['traces'])
  value.value = ['logs']
  await expect.element(screen.getByRole('checkbox', { name: 'Logs' })).toBeChecked()
  await expect.element(screen.getByRole('checkbox', { name: 'Traces' })).not.toBeChecked()
})

test('Space toggles a switch and updates v-model', async () => {
  const value = ref(false)
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(NwSwitch, {
          modelValue: value.value,
          'onUpdate:modelValue': (next: boolean) => {
            value.value = next
          },
          label: 'Automatic retry',
        }),
    ),
  )
  await userEvent.tab()
  await userEvent.keyboard(' ')
  expect(value.value).toBe(true)
  await expect.element(screen.getByRole('switch', { name: 'Automatic retry' })).toBeChecked()
  value.value = false
  await expect.element(screen.getByRole('switch')).not.toBeChecked()
  await expectNoAxeViolations(screen.container)
})

test('disabled switch exposes its disabled state', async () => {
  const screen = await renderWithProvider(NwSwitch, {
    props: { disabled: true },
    attrs: { 'aria-label': 'Maintenance mode' },
  })
  await expect.element(screen.getByRole('switch')).toBeDisabled()
})

test('radio arrows select the next item and round trip the model', async () => {
  const value = ref<AcceptableValue>('arc')
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(
          NwRadioGroup,
          {
            modelValue: value.value,
            'onUpdate:modelValue': (next: AcceptableValue) => {
              value.value = next
            },
            orientation: 'horizontal',
            'aria-label': 'Routing zone',
          },
          () => [
            h(NwRadioGroupItem, { value: 'arc' }, () => 'Arc'),
            h(NwRadioGroupItem, { value: 'circuit' }, () => 'Circuit'),
          ],
        ),
    ),
  )
  await userEvent.tab()
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(screen.getByRole('radio', { name: 'Circuit' })).toBeChecked()
  expect(value.value).toBe('circuit')
  value.value = 'arc'
  await expect.element(screen.getByRole('radio', { name: 'Arc' })).toBeChecked()
  await expectNoAxeViolations(screen.container)
})

test('radio group renders its options and names the group with label', async () => {
  const screen = await renderWithProvider(NwRadioGroup, {
    props: {
      label: 'Default zone',
      defaultValue: 'arc',
      options: [
        { value: 'arc', label: 'Arc' },
        { value: 'ice', label: 'Ice', disabled: true },
      ],
    },
  })
  await expect.element(screen.getByRole('radiogroup', { name: 'Default zone' })).toBeVisible()
  await expect.element(screen.getByRole('radio', { name: 'Arc' })).toBeChecked()
  await expect.element(screen.getByRole('radio', { name: 'Ice' })).toBeDisabled()
  await expectNoAxeViolations(screen.container)
})
