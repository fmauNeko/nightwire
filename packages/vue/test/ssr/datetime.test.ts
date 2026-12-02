import { CalendarDate } from '@internationalized/date'
import { expect, test } from 'vitest'
import { h } from 'vue'
import { NwDatePicker } from '../../src/components/datetime/index.js'
import { renderFamily } from './helpers.js'

test.for([
  {
    name: 'NwDatePicker',
    node: h(NwDatePicker, { label: 'Maintenance date', modelValue: new CalendarDate(2026, 12, 2) }),
    marker: 'aria-label="Maintenance date"',
  },
] as const)('renders $name on the server', async ({ node, marker }) => {
  const html = await renderFamily(() => node)

  expect(html).toContain(marker)
})
