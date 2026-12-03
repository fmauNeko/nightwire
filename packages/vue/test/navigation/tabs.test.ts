import { defineComponent, h, ref } from 'vue'
import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import {
  NwTabs,
  NwTabsContent,
  NwTabsIndicator,
  NwTabsList,
  NwTabsTrigger,
} from '../../src/components/navigation/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

const fixture = (manual = false) =>
  defineComponent({
    setup() {
      const value = ref<string | number>('overview')
      return () =>
        h(
          NwTabs,
          {
            modelValue: value.value,
            'onUpdate:modelValue': (next: string | number) => {
              value.value = next
            },
            activationMode: manual ? 'manual' : 'automatic',
          },
          () => [
            h(NwTabsList, { 'aria-label': 'Endpoint views' }, () => [
              h(NwTabsTrigger, { value: 'overview' }, () => 'Overview'),
              h(NwTabsTrigger, { value: 'history', disabled: true }, () => 'History'),
              h(NwTabsTrigger, { value: 'details' }, () => 'Details'),
              h(NwTabsIndicator),
            ]),
            h(NwTabsContent, { value: 'overview' }, () => 'Traffic summary'),
            h(NwTabsContent, { value: 'details' }, () => 'Encrypted in transit'),
            h('output', { 'aria-label': 'Selected view' }, String(value.value)),
          ],
        )
    },
  })

test('tabs expose linked roles and selected state', async () => {
  await renderWithProvider(fixture())
  await expect
    .element(page.getByRole('tab', { name: 'Overview', exact: true }))
    .toHaveAttribute('aria-selected', 'true')
  await expect.element(page.getByRole('tabpanel')).toHaveTextContent('Traffic summary')
})

test('arrow navigation skips disabled tabs and activates automatically', async () => {
  await renderWithProvider(fixture())
  await userEvent.click(page.getByRole('tab', { name: 'Overview', exact: true }))
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(page.getByRole('tab', { name: 'Details', exact: true })).toHaveFocus()
  await expect.element(page.getByRole('tabpanel')).toHaveTextContent('Encrypted in transit')
})

test('manual tabs wait for Enter before activation', async () => {
  await renderWithProvider(fixture(true))
  await userEvent.click(page.getByRole('tab', { name: 'Overview', exact: true }))
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(page.getByRole('tabpanel')).toHaveTextContent('Traffic summary')
  await userEvent.keyboard('{Enter}')
  await expect.element(page.getByRole('tabpanel')).toHaveTextContent('Encrypted in transit')
})

test('tabs round trip v-model through the parent', async () => {
  await renderWithProvider(fixture())
  await userEvent.click(page.getByRole('tab', { name: 'Details', exact: true }))
  await expect
    .element(page.getByRole('status', { name: 'Selected view' }))
    .toHaveTextContent('details')
})

test('tabs items select the first enabled tab and render named panels', async () => {
  await renderWithProvider(NwTabs, {
    props: {
      label: 'Endpoint views',
      items: [
        { value: 'history', label: 'History', disabled: true },
        { value: 'overview', label: 'Overview' },
      ],
    },
    slots: { overview: () => 'Traffic summary' },
  })
  await expect.element(page.getByRole('tablist', { name: 'Endpoint views' })).toBeVisible()
  await expect
    .element(page.getByRole('tab', { name: 'Overview' }))
    .toHaveAttribute('aria-selected', 'true')
  await expect
    .element(page.getByRole('tabpanel', { name: 'Overview' }))
    .toHaveTextContent('Traffic summary')
})

test('tabs have no axe violations', async () => {
  const screen = await renderWithProvider(fixture())
  await expectNoAxeViolations(screen.container)
})
