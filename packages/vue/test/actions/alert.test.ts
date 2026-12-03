import { expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { defineComponent, h } from 'vue'
import { NwAlert, NwAlertDescription, NwAlertTitle } from '../../src/components/actions/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

function harness(props: Record<string, unknown>) {
  return defineComponent({
    setup: () => () =>
      h(
        'div',
        { class: 'bg-canvas p-2' },
        h(NwAlert, props, () => [
          h(NwAlertTitle, null, () => 'Link degraded'),
          h(NwAlertDescription, null, () => 'Packets are being rerouted'),
        ]),
      ),
  })
}

test('NwAlert uses the alert role for danger and status for info, with an icon per intent', async () => {
  const danger = await renderWithProvider(harness({ intent: 'danger' }))
  await expect.element(danger.getByRole('alert')).toBeVisible()
  expect(danger.container.querySelector('svg')).not.toBeNull()
  await expectNoAxeViolations(danger.container)
  danger.unmount()
  const info = await renderWithProvider(harness({ intent: 'info', variant: 'outline' }))
  await expect.element(info.getByRole('status')).toBeVisible()
  await expectNoAxeViolations(info.container)
})

test('NwAlert urgent forces the alert role and hideIcon drops the icon', async () => {
  const screen = await renderWithProvider(NwAlert, {
    props: { intent: 'success', urgent: true, hideIcon: true, title: 'Backup done' },
  })
  await expect.element(screen.getByRole('alert')).toHaveTextContent('Backup done')
  expect(screen.container.querySelector('svg')).toBeNull()
})

test('NwAlert renders solid and soft variants for every tone without violations', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h(
        'div',
        (['tertiary', 'success', 'warning', 'neutral'] as const).flatMap((intent) =>
          (['soft', 'solid'] as const).map((variant) =>
            h(NwAlert, { intent, variant }, () => `${intent}-${variant}`),
          ),
        ),
      ),
  })
  const screen = await renderWithProvider(Harness)
  expect(screen.container.querySelectorAll('[data-slot=alert]')).toHaveLength(8)
  await expectNoAxeViolations(screen.container)
})

test('NwAlert dismiss button has an accessible name and emits dismiss', async () => {
  const onDismiss = vi.fn()
  const screen = await renderWithProvider(NwAlert, {
    props: { dismissible: true, dismissLabel: 'Close alert', onDismiss },
    slots: { default: 'Saved' },
  })
  await userEvent.click(screen.getByRole('button', { name: 'Close alert' }))
  expect(onDismiss).toHaveBeenCalledTimes(1)
})
