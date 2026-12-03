import { defineComponent, h } from 'vue'
import { expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import {
  NwField,
  NwFieldDescription,
  NwFieldError,
  NwFieldLabel,
  NwForm,
  NwInput,
  NwTextarea,
  type NwFieldSlotProps,
} from '../../src/components/forms/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

test('field associates its label and descriptions with the input', async () => {
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(NwField, { invalid: true }, () => [
          h(NwFieldLabel, {}, () => 'Host'),
          h(NwInput),
          h(NwFieldDescription, { id: 'host-hint' }, () => 'Host name only'),
          h(NwFieldError, { id: 'host-error' }, () => 'Host is unreachable'),
        ]),
    ),
  )
  const input = screen.getByRole('textbox', { name: 'Host' })
  await expect.element(input).toHaveAttribute('aria-invalid', 'true')
  expect(input.element().getAttribute('aria-describedby')?.split(' ').sort()).toEqual([
    'host-error',
    'host-hint',
  ])
  await userEvent.click(screen.getByText('Host', { exact: true }))
  await expect.element(input).toHaveFocus()
  await expectNoAxeViolations(screen.container)
})

test('field disables its native control', async () => {
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(NwField, { disabled: true }, () => [h(NwFieldLabel, {}, () => 'Host'), h(NwInput)]),
    ),
  )
  await expect.element(screen.getByRole('textbox')).toBeDisabled()
})

test('label, hint and error props wire the control once through its control binding', async () => {
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(
          NwField,
          { label: 'Notes', hint: 'Shown to operators', error: 'Enter a reason', required: true },
          { default: ({ control }: NwFieldSlotProps) => h(NwTextarea, control) },
        ),
    ),
  )
  const notes = screen.getByRole('textbox', { name: 'Notes' })
  await expect.element(notes).toHaveAttribute('aria-invalid', 'true')
  await expect.element(notes).toBeRequired()
  await expect.element(notes).toHaveAccessibleDescription('Enter a reason Shown to operators')
  const ids = notes.element().getAttribute('aria-describedby')?.split(' ') ?? []
  expect(new Set(ids).size).toBe(ids.length)
  await expectNoAxeViolations(screen.container)
})

test('control binding joins a control that does not render FieldControl', async () => {
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(
          NwField,
          { label: 'Zone', hint: 'Routing zone for new nodes' },
          {
            default: ({ control }: NwFieldSlotProps) =>
              h('button', { type: 'button', role: 'combobox', ...control }, 'Arc'),
          },
        ),
    ),
  )
  const trigger = screen.getByRole('combobox', { name: 'Zone' })
  await expect.element(trigger).toHaveAccessibleDescription('Routing zone for new nodes')
})

test('form validates required fields and focuses the first invalid control', async () => {
  const submit = vi.fn()
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(NwForm, { onFormSubmit: submit }, () => [
          h(NwField, { name: 'host', required: true }, () => [
            h(NwFieldLabel, {}, () => 'Host'),
            h(NwInput),
            h(NwFieldError),
          ]),
          h('button', { type: 'submit' }, 'Save'),
        ]),
    ),
  )
  await userEvent.click(screen.getByRole('button', { name: 'Save' }))
  expect(submit).not.toHaveBeenCalled()
  await expect.element(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  await expect.element(screen.getByRole('textbox')).toHaveFocus()
})

test('form emits values from named fields on valid submission', async () => {
  const submit = vi.fn()
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(NwForm, { onFormSubmit: submit }, () => [
          h(NwField, { name: 'host' }, () => [
            h(NwFieldLabel, {}, () => 'Host'),
            h(NwInput, { defaultValue: 'node.example' }),
          ]),
          h('button', { type: 'submit' }, 'Save'),
        ]),
    ),
  )
  await userEvent.click(screen.getByRole('button'))
  expect(submit).toHaveBeenCalledWith({ host: 'node.example' }, expect.any(SubmitEvent))
  await expectNoAxeViolations(screen.container)
})

test('server errors are shown and dismissed on edit', async () => {
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(NwForm, { errors: { host: 'Host already registered' } }, () =>
          h(NwField, { name: 'host' }, () => [
            h(NwFieldLabel, {}, () => 'Host'),
            h(NwInput),
            h(NwFieldError),
          ]),
        ),
    ),
  )
  await expect.element(screen.getByText('Host already registered')).toBeVisible()
  await userEvent.fill(screen.getByRole('textbox'), 'relay.example')
  await expect.element(screen.getByText('Host already registered')).not.toBeInTheDocument()
})
