import { defineComponent, h, ref } from 'vue'
import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import {
  NwCollapsible,
  NwCollapsibleContent,
  NwCollapsibleTrigger,
} from '../../src/components/navigation/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

const fixture = (disabled = false) =>
  defineComponent({
    setup() {
      const open = ref(false)
      return () =>
        h(
          NwCollapsible,
          {
            disabled,
            open: open.value,
            'onUpdate:open': (value: boolean) => {
              open.value = value
            },
          },
          () => [
            h(NwCollapsibleTrigger, {}, () => 'Advanced'),
            h(NwCollapsibleContent, {}, () => 'Retry budget'),
            h('output', { 'aria-label': 'Open state' }, String(open.value)),
          ],
        )
    },
  })

test('collapsible toggles and updates the controlled open state', async () => {
  await renderWithProvider(fixture())
  await userEvent.click(page.getByRole('button', { name: 'Advanced' }))
  await expect.element(page.getByText('Retry budget')).toBeVisible()
  await expect.element(page.getByRole('status')).toHaveTextContent('true')
})

test('disabled collapsible exposes an inert trigger', async () => {
  await renderWithProvider(fixture(true))
  await expect.element(page.getByRole('button', { name: 'Advanced' })).toBeDisabled()
  await expect.element(page.getByRole('status')).toHaveTextContent('false')
})

test('collapsible opens with keyboard and passes axe', async () => {
  const screen = await renderWithProvider(fixture())
  await userEvent.tab()
  await userEvent.keyboard('{Enter}')
  await expect
    .element(page.getByRole('button', { name: 'Advanced' }))
    .toHaveAttribute('aria-expanded', 'true')
  await expectNoAxeViolations(screen.container)
})
