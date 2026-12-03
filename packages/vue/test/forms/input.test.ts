import { defineComponent, h, ref } from 'vue'
import { expect, test } from 'vitest'
import { userEvent } from 'vitest/browser'
import {
  NwInput,
  NwInputGroup,
  NwInputGroupAddon,
  NwLabel,
  NwTextarea,
} from '../../src/components/forms/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

test('input round trips edits and parent updates', async () => {
  const value = ref('node')
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(NwInput, {
          modelValue: value.value,
          'onUpdate:modelValue': (next: string | number) => {
            value.value = String(next)
          },
          'aria-label': 'Host',
        }),
    ),
  )
  await userEvent.fill(screen.getByRole('textbox'), 'relay.example')
  expect(value.value).toBe('relay.example')
  value.value = 'edge.example'
  await expect.element(screen.getByRole('textbox')).toHaveValue('edge.example')
})

test.each(['text', 'email', 'password', 'search', 'number', 'tel', 'url'] as const)(
  'renders the %s input type',
  async (type) => {
    const screen = await renderWithProvider(NwInput, {
      props: { type },
      attrs: { 'aria-label': 'Value' },
    })
    expect(screen.container.querySelector('input')?.type).toBe(type)
  },
)

test('invalid and disabled input states reach the native control', async () => {
  const screen = await renderWithProvider(NwInput, {
    props: { invalid: true },
    attrs: { 'aria-label': 'Host', disabled: true },
  })
  await expect.element(screen.getByRole('textbox')).toBeDisabled()
  await expect.element(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
})

test('label click focuses its associated input with slot adornments', async () => {
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h('div', [
          h(NwLabel, { for: 'host' }, () => 'Host'),
          h(NwInput, { id: 'host' }, { leading: () => '@', trailing: () => 'TLS' }),
        ]),
    ),
  )
  await userEvent.click(screen.getByText('Host', { exact: true }))
  await expect.element(screen.getByRole('textbox')).toHaveFocus()
  await expect.element(screen.getByText('TLS')).toBeVisible()
  await expectNoAxeViolations(screen.container)
})

test('input group preserves addon content and input semantics', async () => {
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(NwInputGroup, {}, () => [
          h(NwInputGroupAddon, {}, () => 'https://'),
          h(NwInput, { 'aria-label': 'Endpoint', defaultValue: 'node.example' }),
          h(NwInputGroupAddon, {}, () => ':443'),
        ]),
    ),
  )
  await expect.element(screen.getByText('https://')).toBeVisible()
  await expect.element(screen.getByRole('textbox')).toHaveValue('node.example')
  await expectNoAxeViolations(screen.container)
})

test('input group start and end slots render as addons', async () => {
  const screen = await renderWithProvider(NwInputGroup, {
    slots: {
      start: () => 'https://',
      default: () => h(NwInput, { 'aria-label': 'Endpoint' }),
      end: () => '/api',
    },
  })
  await expect.element(screen.getByText('https://')).toBeVisible()
  await expect.element(screen.getByText('/api')).toBeVisible()
})

test('textarea round trips multiline text', async () => {
  const value = ref('')
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(NwTextarea, {
          modelValue: value.value,
          'onUpdate:modelValue': (next: string | number) => {
            value.value = String(next)
          },
          'aria-label': 'Notes',
        }),
    ),
  )
  await userEvent.fill(screen.getByRole('textbox'), 'Rotate keys\nThen restart')
  expect(value.value).toBe('Rotate keys\nThen restart')
  value.value = 'Done'
  await expect.element(screen.getByRole('textbox')).toHaveValue('Done')
  await expectNoAxeViolations(screen.container)
})

test('textarea autoResize grows with its content', async () => {
  const screen = await renderWithProvider(NwTextarea, {
    props: { autoResize: true },
    attrs: { 'aria-label': 'Notes' },
  })
  const textarea = screen.getByRole('textbox')
  const initialHeight = textarea.element().getBoundingClientRect().height
  await userEvent.fill(textarea, Array.from({ length: 20 }, () => 'relay').join('\n'))
  expect(textarea.element().getBoundingClientRect().height).toBeGreaterThan(initialHeight)
})
