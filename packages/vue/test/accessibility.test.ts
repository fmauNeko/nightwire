import axe from 'axe-core'
import { expect, test } from 'vitest'
import { page } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import App from '../dev/App.vue'

test.each(['nocturne', 'lumen'])('the %s showcase has no axe violations', async (flavor) => {
  const screen = await render(App)
  await screen.getByLabelText('Flavor').selectOptions(flavor)

  const result = await axe.run(screen.container)

  expect(
    result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) })),
  ).toEqual([])
})

test('the showcase reflows at 320 CSS pixels with WCAG text spacing', async () => {
  await page.viewport(320, 900)
  const screen = await render(App)
  const style = document.createElement('style')
  style.textContent =
    '* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; } p { margin-block-end: 2em !important; }'
  document.head.append(style)

  try {
    const main = screen.getByRole('main').element()
    await expect.element(screen.getByRole('heading', { name: 'Vue components' })).toBeVisible()
    expect(main.scrollWidth).toBeLessThanOrEqual(main.clientWidth)
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(
      document.documentElement.clientWidth,
    )
  } finally {
    style.remove()
    await page.viewport(1280, 900)
  }
})
