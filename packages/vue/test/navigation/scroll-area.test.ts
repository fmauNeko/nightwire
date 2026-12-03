import { defineComponent, h } from 'vue'
import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import {
  NwScrollArea,
  NwScrollAreaCorner,
  NwScrollAreaScrollbar,
  NwScrollAreaThumb,
  NwScrollAreaViewport,
} from '../../src/components/navigation/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

const Fixture = defineComponent({
  setup: () => () =>
    h(NwScrollArea, { type: 'always', class: 'h-32 w-64' }, () => [
      h(NwScrollAreaViewport, { role: 'region', 'aria-label': 'Request log' }, () =>
        h('div', { class: 'h-96' }, 'Recent requests'),
      ),
      h(NwScrollAreaScrollbar, {}, () => h(NwScrollAreaThumb)),
      h(NwScrollAreaCorner),
    ]),
})

test('scroll viewport is keyboard focusable', async () => {
  await renderWithProvider(Fixture)
  await userEvent.tab()
  await expect.element(page.getByRole('region', { name: 'Request log' })).toHaveFocus()
})

test('scroll area has no axe violations', async () => {
  const screen = await renderWithProvider(Fixture)
  await expectNoAxeViolations(screen.container)
})
