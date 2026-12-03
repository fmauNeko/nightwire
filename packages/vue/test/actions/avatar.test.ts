import { expect, test } from 'vitest'
import { defineComponent, h } from 'vue'
import {
  NwAvatar,
  NwAvatarFallback,
  NwAvatarGroup,
  NwAvatarImage,
} from '../../src/components/actions/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

test('NwAvatar shows the fallback when the image cannot load and announces its status', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h(NwAvatar, { size: 'lg', status: 'online' }, () => [
        h(NwAvatarImage, { src: 'http://127.0.0.1:1/missing.png', alt: 'Ari' }),
        h(NwAvatarFallback, null, () => 'AC'),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  await expect.element(screen.getByText('AC')).toBeVisible()
  await expect.element(screen.getByText('Online')).toBeInTheDocument()
  expect(screen.getByText('Online').element().className).toContain('sr-only')
  await expectNoAxeViolations(screen.container)
})

test('NwAvatar name renders initials and names the image with its status', async () => {
  const screen = await renderWithProvider(NwAvatar, {
    props: { name: 'Ari Chen', status: 'busy' },
  })
  await expect.element(screen.getByRole('img', { name: 'Ari Chen, Busy' })).toHaveTextContent('A')
  await expectNoAxeViolations(screen.container)
})

test('NwAvatar supports the cut-corner square shape and every status text', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h(
        'div',
        (['online', 'away', 'busy', 'offline'] as const).map((status) =>
          h(NwAvatar, { square: true, status }, () => h(NwAvatarFallback, null, () => status[0])),
        ),
      ),
  })
  const screen = await renderWithProvider(Harness)
  for (const text of ['Online', 'Away', 'Busy', 'Offline'])
    await expect.element(screen.getByText(text)).toBeInTheDocument()
  const square = screen.container.querySelector<HTMLElement>('[data-slot=avatar]')
  expect(square && getComputedStyle(square).clipPath).toMatch(/^polygon/)
  await expectNoAxeViolations(screen.container)
})

test('NwAvatarGroup limits visible avatars and shows the overflow count', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h(NwAvatarGroup, { max: 2, size: 'sm', label: 'Crew' }, () =>
        ['A', 'B', 'C', 'D'].map((letter) =>
          h(NwAvatar, null, () => h(NwAvatarFallback, null, () => letter)),
        ),
      ),
  })
  const screen = await renderWithProvider(Harness)
  await expect.element(screen.getByRole('group', { name: 'Crew' })).toBeVisible()
  await expect.element(screen.getByText(/\+2/)).toBeVisible()
  expect(
    screen.container
      .querySelector('[data-slot=avatar-group]')
      ?.querySelectorAll('[data-slot=avatar]'),
  ).toHaveLength(3)
  await expectNoAxeViolations(screen.container)
})
