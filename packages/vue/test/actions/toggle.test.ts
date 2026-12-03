import { expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { defineComponent, h, ref } from 'vue'
import { NwToggle, NwToggleGroup, NwToggleGroupItem } from '../../src/components/actions/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

test('NwToggle toggles aria-pressed and data-state and emits update:modelValue', async () => {
  const onUpdate = vi.fn()
  const screen = await renderWithProvider(NwToggle, {
    props: { 'onUpdate:modelValue': onUpdate, 'aria-label': 'Bold' },
    slots: { default: 'B' },
  })
  const toggle = screen.getByRole('button', { name: 'Bold' })
  expect(toggle.element().getAttribute('aria-pressed')).toBe('false')
  await userEvent.click(toggle)
  expect(onUpdate).toHaveBeenCalledWith(true)
  expect(toggle.element().getAttribute('data-state')).toBe('on')
  await userEvent.keyboard(' ')
  expect(toggle.element().getAttribute('aria-pressed')).toBe('false')
  await expectNoAxeViolations(screen.container)
})

test('NwToggle supports v-model round trips', async () => {
  const model = ref(false)
  const Harness = defineComponent({
    setup: () => () =>
      h(
        NwToggle,
        {
          modelValue: model.value,
          'onUpdate:modelValue': (value: boolean) => (model.value = value),
          'aria-label': 'Mute',
        },
        () => 'M',
      ),
  })
  const screen = await renderWithProvider(Harness)
  await userEvent.click(screen.getByRole('button', { name: 'Mute' }))
  expect(model.value).toBe(true)
  await expect
    .element(screen.getByRole('button', { name: 'Mute' }))
    .toHaveAttribute('data-state', 'on')
})

test('NwToggle disabled blocks interaction', async () => {
  const screen = await renderWithProvider(NwToggle, {
    props: { disabled: true, 'aria-label': 'Off' },
    slots: { default: 'X' },
  })
  await expect.element(screen.getByRole('button', { name: 'Off' })).toBeDisabled()
})

test('NwToggleGroup single selection uses roving focus with arrow keys', async () => {
  const model = ref<string | undefined>('left')
  const Harness = defineComponent({
    setup: () => () =>
      h(
        NwToggleGroup,
        {
          type: 'single',
          variant: 'outline',
          modelValue: model.value,
          'onUpdate:modelValue': (value: unknown) =>
            (model.value = typeof value === 'string' ? value : undefined),
          'aria-label': 'Alignment',
        },
        () =>
          ['left', 'center', 'right'].map((value) =>
            h(NwToggleGroupItem, { value, 'aria-label': value }, () => value[0]),
          ),
      ),
  })
  const screen = await renderWithProvider(Harness)
  await expect.element(screen.getByRole('group', { name: 'Alignment' })).toBeVisible()
  await userEvent.click(screen.getByRole('button', { name: 'center' }))
  expect(model.value).toBe('center')
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(screen.getByRole('button', { name: 'right' })).toHaveFocus()
  await expectNoAxeViolations(screen.container)
})

test('NwToggleGroup multiple selection keeps several items pressed', async () => {
  const model = ref<string[]>([])
  const Harness = defineComponent({
    setup: () => () =>
      h(
        NwToggleGroup,
        {
          type: 'multiple',
          modelValue: model.value,
          'onUpdate:modelValue': (value: unknown) =>
            (model.value = Array.isArray(value)
              ? value.filter((item): item is string => typeof item === 'string')
              : []),
          'aria-label': 'Format',
        },
        () =>
          ['bold', 'italic'].map((value) =>
            h(NwToggleGroupItem, { value, size: 'sm' }, () => value),
          ),
      ),
  })
  const screen = await renderWithProvider(Harness)
  await userEvent.click(screen.getByRole('button', { name: 'bold' }))
  await userEvent.click(screen.getByRole('button', { name: 'italic' }))
  expect(model.value).toEqual(['bold', 'italic'])
})
