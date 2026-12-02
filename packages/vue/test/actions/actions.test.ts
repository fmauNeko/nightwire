import { expect, test } from 'vitest'
import { render } from 'vitest-browser-vue'
import App from '../../dev/App.vue'

test('sorting by latency updates both row order and the header state', async () => {
  const screen = await render(App)
  const table = screen.getByRole('table', { name: 'Observed latency' })
  const header = table.getByRole('columnheader', { name: 'Latency (ms)' })

  await header.getByRole('button').click()

  await expect.element(header).toHaveAttribute('aria-sort', 'ascending')
  await expect
    .element(table.getByRole('row').nth(1).getByRole('cell').first())
    .toHaveTextContent('Arc')
})
