import { expect, test } from 'vitest'
import { h } from 'vue'
import { NwSelect, NwCombobox } from '../../src/components/selection/index.js'
import { renderFamily } from './helpers.js'

test.for([
  {
    name: 'NwSelect',
    node: h(NwSelect, { options: [{ value: 'arc', label: 'Arc' }], 'aria-label': 'Routing zone' }),
    marker: 'aria-label="Routing zone"',
  },
  {
    name: 'NwCombobox',
    node: h(NwCombobox, { options: [{ value: 'arc', label: 'Arc' }], 'aria-label': 'Find a zone' }),
    marker: 'aria-label="Find a zone"',
  },
] as const)('renders $name on the server', async ({ node, marker }) => {
  const html = await renderFamily(() => node)

  expect(html).toContain(marker)
})
