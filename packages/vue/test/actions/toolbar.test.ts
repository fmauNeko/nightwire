import { expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { defineComponent, h } from 'vue'
import {
  NwToolbar,
  NwToolbarButton,
  NwToolbarLink,
  NwToolbarSeparator,
  NwToolbarToggleGroup,
  NwToolbarToggleItem,
} from '../../src/components/actions/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

function toolbarHarness(onCut: () => void) {
  return defineComponent({
    setup: () => () =>
      h(NwToolbar, { 'aria-label': 'Editor tools' }, () => [
        h(NwToolbarButton, { onClick: onCut }, () => 'Cut'),
        h(NwToolbarSeparator),
        h(NwToolbarToggleGroup, { type: 'single', 'aria-label': 'Align' }, () => [
          h(NwToolbarToggleItem, { value: 'left' }, () => 'Left'),
          h(NwToolbarToggleItem, { value: 'right' }, () => 'Right'),
        ]),
        h(NwToolbarLink, { href: '#share' }, () => 'Share'),
      ]),
  })
}

test('NwToolbar exposes role=toolbar with its accessible name', async () => {
  const screen = await renderWithProvider(toolbarHarness(vi.fn()))
  await expect.element(screen.getByRole('toolbar', { name: 'Editor tools' })).toBeVisible()
  await expectNoAxeViolations(screen.container)
})

test('NwToolbar uses roving focus: one tab stop, arrows move between items', async () => {
  const onCut = vi.fn()
  const screen = await renderWithProvider(toolbarHarness(onCut))
  await userEvent.tab()
  await expect.element(screen.getByRole('button', { name: 'Cut' })).toHaveFocus()
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(screen.getByRole('button', { name: 'Left' })).toHaveFocus()
  await userEvent.keyboard('{ArrowLeft}{Enter}')
  expect(onCut).toHaveBeenCalledTimes(1)
})

test('NwToolbarToggleGroup selects one item and reflects it in aria-pressed', async () => {
  const screen = await renderWithProvider(toolbarHarness(vi.fn()))
  const left = screen.getByRole('button', { name: 'Left' })
  await userEvent.click(left)
  expect(left.element().getAttribute('aria-pressed')).toBe('true')
  expect(left.element().getAttribute('data-state')).toBe('on')
})

test('NwToolbarSeparator is a vertical divider inside a horizontal toolbar', async () => {
  const screen = await renderWithProvider(toolbarHarness(vi.fn()))
  const separator = screen.container.querySelector('[role="toolbar"] > :nth-child(2)')
  expect(separator).toBeInstanceOf(HTMLElement)
  const rect = (separator as HTMLElement).getBoundingClientRect()
  expect(rect.width).toBeLessThanOrEqual(2)
  expect(rect.height).toBeGreaterThan(10)
})
