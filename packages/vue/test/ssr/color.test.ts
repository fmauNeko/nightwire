import { expect, test } from 'vitest'
import { h } from 'vue'
import {
  NwColorArea,
  NwColorField,
  NwColorPicker,
  NwColorSlider,
  NwColorSwatch,
  NwColorSwatchPicker,
  NwColorSwatchPickerItem,
} from '../../src/components/color/index.js'
import { renderFamily } from './helpers.js'

test.for([
  {
    name: 'NwColorArea',
    node: h(NwColorArea, { defaultValue: 'hsl(120, 50%, 50%)', 'aria-label': 'Paint area' }),
    marker: 'aria-label="Paint area"',
  },
  {
    name: 'NwColorAreaThumb',
    node: h(NwColorArea, { defaultValue: 'hsl(120, 50%, 50%)', 'aria-label': 'Paint area' }),
    marker: 'role="slider"',
  },
  {
    name: 'NwColorField',
    node: h(NwColorField, { modelValue: '#848fff', label: 'Dye hex' }),
    marker: 'aria-label="Dye hex"',
  },
  {
    name: 'NwColorSlider',
    node: h(NwColorSlider, { channel: 'hue', modelValue: '#848fff', label: 'Hue' }),
    marker: 'aria-label="Hue"',
  },
  {
    name: 'NwColorSliderTrack',
    node: h(NwColorSlider, { channel: 'alpha', modelValue: '#848fff', label: 'Alpha' }),
    marker: 'aria-label="Alpha"',
  },
  {
    name: 'NwColorSwatch',
    node: h(NwColorSwatch, { color: '#848fff', label: 'Indigo' }),
    marker: 'aria-label="Indigo"',
  },
  {
    name: 'NwColorSwatchPicker',
    node: h(NwColorSwatchPicker, { modelValue: '#848fff', 'aria-label': 'Signal presets' }, () => [
      h(NwColorSwatchPickerItem, { value: '#848fff', label: 'Indigo' }),
    ]),
    marker: 'aria-label="Signal presets"',
  },
  {
    name: 'NwColorSwatchPickerItem',
    node: h(NwColorSwatchPicker, { modelValue: '#848fff', 'aria-label': 'Signal presets' }, () => [
      h(NwColorSwatchPickerItem, { value: '#848fff', label: 'Indigo' }),
    ]),
    marker: 'aria-label="Indigo"',
  },
  {
    name: 'NwColorPicker',
    node: h(NwColorPicker, { label: 'Marker color', modelValue: '#848fff' }),
    marker: 'aria-label="Marker color"',
  },
] as const)('renders $name on the server', async ({ node, marker }) => {
  const html = await renderFamily(() => node)

  expect(html).toContain(marker)
})
