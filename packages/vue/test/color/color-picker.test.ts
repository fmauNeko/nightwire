import { expect, test, vi } from 'vitest'
import { defineComponent, h, ref } from 'vue'
import { page, userEvent } from 'vitest/browser'
import { NwColorPicker } from '../../src/components/color/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

test('picker opens a DOM dialog and Escape returns focus to its trigger', async () => {
  const screen = await renderWithProvider(NwColorPicker, { props: { label: 'Interface accent' } })
  const trigger = screen.getByRole('button', { name: 'Interface accent' })
  await userEvent.click(trigger)
  await expect.element(page.getByRole('dialog', { name: 'Interface accent' })).toBeVisible()
  expect(document.querySelector('input[type="color"]')).toBeNull()
  await userEvent.keyboard('{Escape}')
  await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
  await expect.element(trigger).toHaveFocus()
})

test('open picker paints above a z-indexed app layer', async () => {
  // Full-screen shells stack their own z-index layers; the portalled picker must still be the
  // topmost element where it is drawn.
  const Harness = defineComponent(
    () => () =>
      h('div', { style: 'position: fixed; inset: 0; z-index: 10; pointer-events: auto' }, [
        h(NwColorPicker, { label: 'Interface accent' }),
      ]),
  )
  await renderWithProvider(Harness)
  await userEvent.click(page.getByRole('button', { name: 'Interface accent' }))
  await expect.element(page.getByRole('dialog', { name: 'Interface accent' })).toBeVisible()
  await Promise.all(document.getAnimations().map((animation) => animation.finished))
  const dialog = page.getByRole('dialog', { name: 'Interface accent' }).element()
  const box = dialog.getBoundingClientRect()
  const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)
  expect(dialog.contains(hit)).toBe(true)
})

test('picker commits field edits in the requested Reka format', async () => {
  const update = vi.fn()
  const screen = await renderWithProvider(NwColorPicker, {
    props: { defaultValue: '#ff0000', format: 'rgb', 'onUpdate:modelValue': update },
  })
  await userEvent.click(screen.getByRole('button'))
  await userEvent.fill(page.getByRole('textbox', { name: 'Color value' }), '#00ff00')
  await userEvent.keyboard('{Enter}')
  expect(update).toHaveBeenLastCalledWith('rgb(0, 255, 0)')
})

test('default presets are the active flavor accents from @nightwire/palette', async () => {
  const Harness = defineComponent({
    setup() {
      const value = ref('#ff0000')
      return () =>
        h('div', [
          h(NwColorPicker, {
            modelValue: value.value,
            'onUpdate:modelValue': (next: string) => {
              value.value = next
            },
            label: 'Interface accent',
          }),
          h('output', { 'aria-label': 'Saved color' }, value.value),
        ])
    },
  })
  const screen = await renderWithProvider(Harness)
  await userEvent.click(screen.getByRole('button', { name: 'Interface accent' }))
  await userEvent.click(page.getByRole('option', { name: 'Indigo' }))
  await expect.element(screen.getByLabelText('Saved color')).toHaveTextContent('#848fff')
  await userEvent.keyboard('{Escape}')
})

test('open picker with presets has no axe violations', async () => {
  const screen = await renderWithProvider(NwColorPicker, {
    props: {
      presets: [
        { value: '#ff0000', label: 'Red' },
        { value: '#00ff00', label: 'Green' },
      ],
    },
  })
  await userEvent.click(screen.getByRole('button'))
  await expect.element(page.getByRole('dialog')).toBeVisible()
  await expectNoAxeViolations(document.body)
})

test('picker round-trips controlled alpha values and follows parent replacement', async () => {
  const Harness = defineComponent({
    setup() {
      const value = ref('#ff000080')
      return () =>
        h('div', [
          h(NwColorPicker, {
            modelValue: value.value,
            'onUpdate:modelValue': (next: string) => {
              value.value = next
            },
            label: 'Paint',
          }),
          h('output', { 'aria-label': 'Saved color' }, value.value),
          h(
            'button',
            {
              onClick: () => {
                value.value = '#0000ff40'
              },
            },
            'Load blue',
          ),
        ])
    },
  })
  const screen = await renderWithProvider(Harness)
  await userEvent.click(screen.getByRole('button', { name: 'Paint' }))
  await expect.element(page.getByRole('textbox')).toHaveValue('#ff000080')
  await userEvent.fill(page.getByRole('textbox'), '#00ff0080')
  await userEvent.keyboard('{Enter}')
  await expect.element(screen.getByLabelText('Saved color')).toHaveTextContent('#00ff0080')
  await userEvent.keyboard('{Escape}')
  await userEvent.click(screen.getByRole('button', { name: 'Load blue' }))
  await userEvent.click(screen.getByRole('button', { name: 'Paint' }))
  await expect.element(page.getByRole('textbox')).toHaveValue('#0000ff40')
  await expect
    .element(page.getByRole('slider', { name: 'Alpha' }))
    .toHaveAttribute('aria-valuetext', '25%')
})
