import { expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { defineComponent, h } from 'vue'
import {
  NwButton,
  NwButtonGroup,
  NwIconButton,
  NwSpinner,
} from '../../src/components/actions/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

test('NwButton renders a native button with type=button by default', async () => {
  const screen = await renderWithProvider(NwButton, { slots: { default: 'Deploy' } })
  const button = screen.getByRole('button', { name: 'Deploy' })
  await expect.element(button).toBeVisible()
  expect(button.element().getAttribute('type')).toBe('button')
  await expectNoAxeViolations(screen.container)
})

test('NwButton emits click and ignores clicks while disabled', async () => {
  const onClick = vi.fn()
  const screen = await renderWithProvider(NwButton, {
    props: { onClick },
    slots: { default: 'Go' },
  })
  await userEvent.click(screen.getByRole('button'))
  expect(onClick).toHaveBeenCalledTimes(1)
  await screen.rerender({ onClick, disabled: true })
  await expect.element(screen.getByRole('button')).toBeDisabled()
})

test('NwButton activates with Enter and Space from the keyboard', async () => {
  const onClick = vi.fn()
  const screen = await renderWithProvider(NwButton, {
    props: { onClick },
    slots: { default: 'Go' },
  })
  await userEvent.tab()
  await expect.element(screen.getByRole('button')).toHaveFocus()
  await userEvent.keyboard('{Enter}')
  await userEvent.keyboard(' ')
  expect(onClick).toHaveBeenCalledTimes(2)
})

test('NwButton loading sets aria-busy, disables and keeps the label for assistive tech', async () => {
  const screen = await renderWithProvider(NwButton, {
    props: { loading: true },
    slots: { default: 'Saving' },
  })
  const button = screen.getByRole('button', { name: 'Saving' })
  expect(button.element().getAttribute('aria-busy')).toBe('true')
  await expect.element(button).toBeDisabled()
  await expectNoAxeViolations(screen.container)
})

test('NwButton supports every variant, intent, size and motif without axe violations', async () => {
  const variants = ['solid', 'soft', 'outline', 'ghost', 'link'] as const
  const intents = [
    'primary',
    'secondary',
    'tertiary',
    'neutral',
    'info',
    'success',
    'warning',
    'danger',
  ] as const
  const sizes = ['xs', 'sm', 'md', 'lg'] as const
  const Harness = defineComponent({
    setup: () => () =>
      h('div', [
        ...variants.flatMap((variant) =>
          intents.map((intent) => h(NwButton, { variant, intent }, () => `${variant}-${intent}`)),
        ),
        ...sizes.map((size) => h(NwButton, { size }, () => `size-${size}`)),
        h(NwButton, { cut: true, wire: true, glow: 'sm', variant: 'soft' }, () => 'Cut and wire'),
        h(NwButton, { icon: true, 'aria-label': 'Add' }, () => '+'),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  expect(screen.container.querySelectorAll('button')).toHaveLength(40 + 4 + 2)
  await expectNoAxeViolations(screen.container, { disableRules: ['color-contrast'] })
})

test('NwButton icon renders a square control and block fills the row', async () => {
  const screen = await renderWithProvider(NwButton, {
    props: { icon: true, 'aria-label': 'Add' },
    slots: { default: '+' },
  })
  const rect = screen.getByRole('button', { name: 'Add' }).element().getBoundingClientRect()
  expect(rect.width).toBe(rect.height)
  const wide = await renderWithProvider(NwButton, {
    props: { block: true },
    slots: { default: 'Wide' },
  })
  expect(
    wide.getByRole('button', { name: 'Wide' }).element().getBoundingClientRect().width,
  ).toBeGreaterThan(200)
})

test('NwButton as=a renders a link with aria-disabled when disabled', async () => {
  const screen = await renderWithProvider(NwButton, {
    props: { as: 'a', href: '#x', disabled: true },
    slots: { default: 'Docs' },
  })
  const link = screen.getByRole('link', { name: 'Docs' }).element()
  expect(link.getAttribute('aria-disabled')).toBe('true')
  expect(link.hasAttribute('type')).toBe(false)
})

test('NwButtonGroup is a labelled group of attached buttons', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h(NwButtonGroup, { label: 'View mode' }, () => [
        h(NwButton, null, () => 'One'),
        h(NwButton, null, () => 'Two'),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  await expect.element(screen.getByRole('group', { name: 'View mode' })).toBeVisible()
  const buttons = screen.container.querySelectorAll('button')
  expect(getComputedStyle(buttons[1] as HTMLElement).borderStartStartRadius).toBe('0px')
  await expectNoAxeViolations(screen.container)
})

test('NwIconButton names an icon-only button through its label', async () => {
  const onClick = vi.fn()
  const screen = await renderWithProvider(NwIconButton, {
    props: { label: 'Attach filter', onClick },
    slots: { default: '+' },
  })
  await userEvent.click(screen.getByRole('button', { name: 'Attach filter' }))
  expect(onClick).toHaveBeenCalledTimes(1)
  await expectNoAxeViolations(screen.container)
})

test('NwSpinner exposes role=status with a screen reader label, or nothing when decorative', async () => {
  const screen = await renderWithProvider(NwSpinner, { props: { label: 'Fetching' } })
  await expect.element(screen.getByRole('status')).toHaveTextContent('Fetching')
  await expectNoAxeViolations(screen.container)
  await screen.rerender({ decorative: true })
  expect(screen.container.querySelector('[role=status]')).toBeNull()
})
