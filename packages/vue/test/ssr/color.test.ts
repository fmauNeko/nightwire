import { expect, test } from 'vitest'
import { h } from 'vue'
import { NwColorPicker } from '../../src/components/color/index.js'
import { renderFamily } from './helpers.js'

test.for([
  {
    name: 'NwColorPicker',
    node: h(NwColorPicker, {
      label: 'Marker color',
      modelValue: '#4af374',
      swatches: [{ value: '#4af374', label: 'Matrix' }],
    }),
    marker: 'aria-label="Matrix"',
  },
] as const)('renders $name on the server', async ({ node, marker }) => {
  const html = await renderFamily(() => node)

  expect(html).toContain(marker)
})
