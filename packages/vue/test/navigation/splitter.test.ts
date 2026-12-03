import { defineComponent, h } from 'vue'
import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import {
  NwSplitterGroup,
  NwSplitterPanel,
  NwSplitterResizeHandle,
} from '../../src/components/navigation/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

const Fixture = defineComponent({
  setup: () => () =>
    h(
      NwSplitterGroup,
      { direction: 'horizontal', class: 'h-48 w-96', keyboardResizeBy: 10 },
      () => [
        h(NwSplitterPanel, { defaultSize: 50, minSize: 20, 'data-testid': 'left' }, () => 'Routes'),
        h(NwSplitterResizeHandle),
        h(NwSplitterPanel, { defaultSize: 50, minSize: 20 }, () => 'Inspector'),
      ],
    ),
})

test('splitter separator is keyboard focusable with an accessible name', async () => {
  await renderWithProvider(Fixture)
  await userEvent.tab()
  await expect.element(page.getByRole('separator', { name: 'Resize panels' })).toHaveFocus()
})

test('splitter ArrowRight resizes the preceding panel', async () => {
  await renderWithProvider(Fixture)
  await expect.element(page.getByTestId('left')).toHaveAttribute('data-panel-size', '50.0')
  await userEvent.tab()
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(page.getByTestId('left')).toHaveAttribute('data-panel-size', '60.0')
})

test('splitter has no axe violations', async () => {
  const screen = await renderWithProvider(Fixture)
  await expectNoAxeViolations(screen.container)
})
