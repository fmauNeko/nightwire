import { expect, test } from 'vitest'
import { defineComponent, h } from 'vue'
import { NwHudPanel, NwNeonText, NwStatBar } from '../../src/components/actions/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

test('NwHudPanel renders its header title, status, actions, body and footer', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h(
        NwHudPanel,
        {
          title: 'Relay',
          status: 'Online',
          intent: 'success',
          scanlines: true,
          'data-testid': 'panel',
        },
        {
          default: () => 'Uplink stable',
          actions: () => h('button', { type: 'button' }, 'Refresh'),
          footer: () => 'Synced 2 s ago',
        },
      ),
  })
  const screen = await renderWithProvider(Harness)
  await expect.element(screen.getByRole('region', { name: 'Relay' })).toBeVisible()
  await expect.element(screen.getByRole('heading', { name: 'Relay' })).toBeVisible()
  await expect.element(screen.getByText('Online')).toBeVisible()
  await expect.element(screen.getByText('Uplink stable')).toBeVisible()
  await expect.element(screen.getByRole('button', { name: 'Refresh' })).toBeVisible()
  await expect.element(screen.getByText('Synced 2 s ago')).toBeVisible()
  const panel = screen.getByTestId('panel').element()
  expect(panel.className).toContain('--nw-success')
  expect(panel.className).toMatch(/\bcut\b/)
  await expectNoAxeViolations(screen.container)
})

test('NwHudPanel works without a header, solid and without cut corners', async () => {
  const screen = await renderWithProvider(NwHudPanel, {
    props: { solid: true, cut: false, 'data-testid': 'panel' },
    slots: { default: 'Plain body' },
  })
  expect(screen.container.querySelector('header')).toBeNull()
  expect(screen.getByTestId('panel').element().className).not.toMatch(/\bcut\b/)
  await expect.element(screen.getByText('Plain body')).toBeVisible()
})

test('NwStatBar is a labelled meter with clamped values', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h('div', [
        h(NwStatBar, { label: 'Shield', value: 72, intent: 'info', glow: true }),
        h(NwStatBar, {
          label: 'Hull',
          value: 140,
          max: 100,
          segments: 5,
          critical: true,
          size: 'lg',
          intent: 'danger',
          valueText: '100 of 100 hull',
        }),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  const shield = screen.getByRole('meter', { name: 'Shield' }).element()
  expect(shield.getAttribute('aria-valuenow')).toBe('72')
  expect(shield.getAttribute('aria-valuemin')).toBe('0')
  expect(shield.getAttribute('aria-valuemax')).toBe('100')
  const hull = screen.getByRole('meter', { name: 'Hull' }).element()
  expect(hull.getAttribute('aria-valuenow')).toBe('100')
  expect(hull.getAttribute('aria-valuetext')).toBe('100 of 100 hull')
  await expectNoAxeViolations(screen.container, { disableRules: ['color-contrast'] })
})

test('NwNeonText renders as the requested element with the wire gradient on demand', async () => {
  const Harness = defineComponent({
    setup: () => () => h(NwNeonText, { as: 'h2', intent: 'primary', glitch: true }, () => 'ONLINE'),
  })
  const screen = await renderWithProvider(Harness)
  await expect.element(screen.getByRole('heading', { name: 'ONLINE', level: 2 })).toBeVisible()
  const wire = await renderWithProvider(NwNeonText, {
    props: { wire: true, glow: 'halo' },
    slots: { default: 'WIRE' },
  })
  expect(wire.getByText('WIRE').element().className).toContain('text-wire')
})
