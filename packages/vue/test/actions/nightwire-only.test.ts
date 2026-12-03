import { expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { defineComponent, h } from 'vue'
import {
  NwChip,
  NwCode,
  NwEmpty,
  NwLayout,
  NwList,
  NwMeter,
  NwStat,
} from '../../src/components/actions/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

test('NwChip remove button is named and emits remove', async () => {
  const onRemove = vi.fn()
  const screen = await renderWithProvider(NwChip, {
    props: { intent: 'info', removeLabel: 'Remove Arc filter', onRemove },
    slots: { default: 'Arc filter' },
  })
  await userEvent.click(screen.getByRole('button', { name: 'Remove Arc filter' }))
  expect(onRemove).toHaveBeenCalledTimes(1)
  await expectNoAxeViolations(screen.container)
})

test('NwCode block is a focusable scroll region and inline code stays inline', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h(NwLayout, { layout: 'stack' }, () => [
        h(NwCode, { block: true }, () => 'pnpm --filter @nightwire/vue dev'),
        h('p', ['Run ', h(NwCode, null, () => 'routeList()'), ' first.']),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  expect(screen.container.querySelector('pre')?.getAttribute('tabindex')).toBe('0')
  expect(screen.getByText('routeList()').element().tagName).toBe('CODE')
  await expectNoAxeViolations(screen.container)
})

test('NwMeter, NwStat, NwEmpty and NwList render their native semantics', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h('div', [
        h(NwMeter, { label: 'Storage use', value: 72, low: 55, high: 85, optimum: 25 }),
        h(NwStat, { label: 'Round-trip time', value: 7, detail: 'Milliseconds' }),
        h(NwEmpty, { title: 'No replay sessions', description: 'Start a replay first.' }),
        h(NwList, { ordered: true, items: ['Read the status', 'Check the logs'] }),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  await expect
    .element(screen.getByRole('meter', { name: 'Storage use' }))
    .toHaveAttribute('value', '72')
  await expect.element(screen.getByRole('term')).toHaveTextContent('Round-trip time')
  await expect.element(screen.getByText('No replay sessions')).toBeVisible()
  expect(screen.getByRole('listitem').all()).toHaveLength(2)
  await expectNoAxeViolations(screen.container)
})
