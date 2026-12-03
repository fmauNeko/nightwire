import { expect, test } from 'vitest'
import { defineComponent, h } from 'vue'
import {
  NwAspectRatio,
  NwAvatar,
  NwAvatarFallback,
  NwBadge,
  NwCard,
  NwCardContent,
  NwCardDescription,
  NwCardFooter,
  NwCardHeader,
  NwCardTitle,
  NwKbd,
  NwKeyHint,
  NwLink,
  NwSeparator,
  NwSkeleton,
  NwStatBar,
} from '../../src/components/actions/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

test('small sizes use the 2xs type step instead of the inherited size', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h('div', { style: 'font-size: 20px' }, [
        h('span', { 'data-testid': 'step', style: 'font-size: var(--nw-text-2xs)' }, '2xs'),
        h(NwAvatar, { size: 'xs', 'data-testid': 'avatar' }, () =>
          h(NwAvatarFallback, null, () => 'AC'),
        ),
        h(NwBadge, { size: 'xs', 'data-testid': 'badge' }, () => 'Down'),
        h(NwKbd, { size: 'sm', 'data-testid': 'kbd' }, () => 'E'),
        h(NwSeparator, { label: 'Vitals' }),
        h(NwStatBar, { size: 'sm', label: 'Power', value: 50, 'data-testid': 'stat' }),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  const fontSize = (element: Element) => getComputedStyle(element).fontSize
  const step = fontSize(screen.getByTestId('step').element())
  expect(step).not.toBe('20px')
  expect({
    avatar: fontSize(screen.getByTestId('avatar').element()),
    badge: fontSize(screen.getByTestId('badge').element()),
    kbd: fontSize(screen.getByTestId('kbd').element()),
    separator: fontSize(screen.getByText('Vitals').element()),
    stat: fontSize(screen.getByTestId('stat').element()),
  }).toEqual({ avatar: step, badge: step, kbd: step, separator: step, stat: step })
})

test('NwBadge renders intent, accent and dot variants and stays accessible', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h('div', [
        h(NwBadge, { intent: 'success', dot: true }, () => 'Online'),
        h(NwBadge, { accent: 'synth', variant: 'outline', size: 'lg' }, () => 'Synth'),
        h(NwBadge, { variant: 'solid', intent: 'danger', size: 'sm' }, () => 'Down'),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  await expect.element(screen.getByText('Online')).toBeVisible()
  expect(screen.getByText('Synth').element().className).toContain('--nw-synth')
  expect(screen.getByText('Online').element().className).toContain('--nw-success')
  await expectNoAxeViolations(screen.container)
})

test('NwKbd and NwKeyHint render each key in a kbd element with a label', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h('div', [
        h(NwKbd, null, () => 'Esc'),
        h(NwKeyHint, { keys: ['Ctrl', 'K'], label: 'Search' }),
        h(NwKeyHint, { keys: ['Enter'], label: 'Confirm', disabled: true }),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  expect(screen.container.querySelectorAll('kbd')).toHaveLength(4)
  await expect.element(screen.getByText('Search')).toBeVisible()
  expect(screen.getByText('Confirm').element().parentElement?.getAttribute('aria-disabled')).toBe(
    'true',
  )
  await expectNoAxeViolations(screen.container, { disableRules: ['color-contrast'] })
})

test('NwCard composes its parts and reflects the selected state', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h(
        NwCard,
        { variant: 'interactive', selected: true, cut: true, 'data-testid': 'card' },
        () => [
          h(NwCardHeader, null, () => [
            h(NwCardTitle, { as: 'h2' }, () => 'Relay'),
            h(NwCardDescription, null, () => 'Uplink status'),
          ]),
          h(NwCardContent, null, () => 'Stable'),
          h(NwCardFooter, null, () => 'Updated now'),
        ],
      ),
  })
  const screen = await renderWithProvider(Harness)
  expect(screen.getByTestId('card').element().hasAttribute('data-selected')).toBe(true)
  await expect.element(screen.getByRole('heading', { name: 'Relay', level: 2 })).toBeVisible()
  await expect.element(screen.getByText('Updated now')).toBeVisible()
  await expectNoAxeViolations(screen.container)
})

test('NwSeparator exposes orientation, label and the decorative state', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h('div', [
        h(NwSeparator, { decorative: true, 'data-testid': 'plain' }),
        h(NwSeparator, { label: 'Section', wire: true }),
        h(NwSeparator, { orientation: 'vertical', 'data-testid': 'vertical' }),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  expect(screen.getByTestId('plain').element().getAttribute('role')).toBe('none')
  await expect.element(screen.getByText('Section')).toBeVisible()
  const vertical = screen.getByTestId('vertical').element()
  expect(vertical.getAttribute('role')).toBe('separator')
  expect(vertical.getAttribute('aria-orientation')).toBe('vertical')
  await expectNoAxeViolations(screen.container)
})

test('NwSkeleton hides from assistive tech and NwAspectRatio keeps its ratio', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h('div', { style: 'width:200px' }, [
        h(NwSkeleton, { shape: 'circle', 'data-testid': 'skeleton' }),
        h(NwAspectRatio, { ratio: 2, 'data-testid': 'ratio' }, () => h('span', 'wide')),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  expect(screen.getByTestId('skeleton').element().getAttribute('aria-hidden')).toBe('true')
  const box = screen.getByTestId('ratio').element().getBoundingClientRect()
  expect(Math.round(box.width / box.height)).toBe(2)
  await expectNoAxeViolations(screen.container)
})

test('NwLink adds rel, target and a hint when external and drops href when disabled', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h('div', [
        h(NwLink, { href: 'https://example.com', external: true }, () => 'Docs'),
        h(NwLink, { href: '/local', variant: 'muted', disabled: true }, () => 'Locked'),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  const external = screen.getByRole('link', { name: /Docs/ }).element()
  expect(external.getAttribute('target')).toBe('_blank')
  expect(external.getAttribute('rel')).toBe('noopener noreferrer')
  expect(external.textContent).toContain('opens in a new tab')
  const locked = screen.getByText('Locked').element()
  expect(locked.hasAttribute('href')).toBe(false)
  expect(locked.getAttribute('aria-disabled')).toBe('true')
  await expectNoAxeViolations(screen.container, { disableRules: ['color-contrast'] })
})
