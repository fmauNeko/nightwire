import { expect, test } from 'vitest'
import { h } from 'vue'
import {
  NwCheckbox,
  NwField,
  NwInput,
  NwInputGroup,
  NwRadioGroup,
  NwSlider,
  NwSwitch,
  NwTextarea,
} from '../../src/components/forms/index.js'
import { renderFamily } from './helpers.js'

test.for([
  {
    name: 'NwCheckbox',
    node: h(NwCheckbox, { label: 'Mirror traffic', modelValue: 'indeterminate' }),
    marker: 'aria-checked="mixed"',
  },
  {
    name: 'NwField',
    node: h(NwField, { label: 'Endpoint', hint: 'Use only the host name' }),
    marker: 'Use only the host name</p>',
  },
  {
    name: 'NwInput',
    node: h(NwInput, { modelValue: 'node.example' }),
    marker: 'value="node.example"',
  },
  {
    name: 'NwInputGroup',
    node: h(NwInputGroup, null, { start: () => 'https://', default: () => h('input') }),
    marker: 'https://</span>',
  },
  {
    name: 'NwRadioGroup',
    node: h(NwRadioGroup, {
      label: 'Default zone',
      options: [{ value: 'arc', label: 'Arc' }],
      modelValue: 'arc',
    }),
    marker: 'aria-checked="true"',
  },
  {
    name: 'NwSlider',
    node: h(NwSlider, { label: 'Alert level', modelValue: [70] }),
    marker: 'role="slider"',
  },
  {
    name: 'NwSwitch',
    node: h(NwSwitch, { label: 'Automatic retry', modelValue: true }),
    marker: 'aria-checked="true"',
  },
  {
    name: 'NwTextarea',
    node: h(NwTextarea, { modelValue: 'Draft note' }),
    marker: '>Draft note</textarea>',
  },
] as const)('renders $name on the server', async ({ node, marker }) => {
  const html = await renderFamily(() => node)

  expect(html).toContain(marker)
})
