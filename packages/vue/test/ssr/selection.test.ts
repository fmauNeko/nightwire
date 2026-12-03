import { expect, test } from 'vitest'
import { defineComponent, h } from 'vue'
import type { Component } from 'vue'
import {
  NwSelect,
  NwSelectTrigger,
  NwSelectValue,
  NwSelectContent,
  NwSelectItem,
  NwSelectGroup,
  NwSelectLabel,
  NwSelectSeparator,
  NwSelectScrollUpButton,
  NwSelectScrollDownButton,
  NwCombobox,
  NwComboboxAnchor,
  NwComboboxInput,
  NwComboboxTrigger,
  NwComboboxCancel,
  NwComboboxContent,
  NwComboboxEmpty,
  NwComboboxGroup,
  NwComboboxItem,
  NwComboboxLabel,
  NwComboboxSeparator,
  NwAutocomplete,
  NwAutocompleteAnchor,
  NwAutocompleteInput,
  NwAutocompleteTrigger,
  NwAutocompleteCancel,
  NwAutocompleteContent,
  NwAutocompleteEmpty,
  NwAutocompleteGroup,
  NwAutocompleteItem,
  NwAutocompleteLabel,
  NwAutocompleteSeparator,
  NwListbox,
  NwListboxContent,
  NwListboxFilter,
  NwListboxGroup,
  NwListboxGroupLabel,
  NwListboxItem,
} from '../../src/components/selection/index.js'
import { renderFamily } from './helpers.js'

/** A closed NwSelect: trigger, value, hidden form input; the portal stays client-side. */
const SelectView = defineComponent({
  render: () =>
    h(NwSelect, { modelValue: 'arc', name: 'zone' }, () => [
      h(NwSelectTrigger, { 'aria-label': 'Routing zone' }, () => h(NwSelectValue)),
      h(NwSelectContent, { 'aria-label': 'Zones' }, () => [
        h(NwSelectScrollUpButton),
        h(NwSelectGroup, null, () => [
          h(NwSelectLabel, null, () => 'Core zones'),
          h(NwSelectItem, { value: 'arc' }, () => 'Arc'),
        ]),
        h(NwSelectSeparator),
        h(NwSelectScrollDownButton),
      ]),
    ]),
})

/** A closed NwCombobox: anchor, input, cancel and trigger buttons. */
const ComboboxView = defineComponent({
  render: () =>
    h(NwCombobox, { modelValue: null }, () => [
      h(NwComboboxAnchor, null, () => [
        h(NwComboboxInput, { 'aria-label': 'Endpoint search' }),
        h(NwComboboxCancel),
        h(NwComboboxTrigger),
      ]),
      h(NwComboboxContent, { 'aria-label': 'Endpoints' }, () => [
        h(NwComboboxGroup, null, () => [
          h(NwComboboxLabel, null, () => 'Reachable'),
          h(NwComboboxItem, { value: 'Arc relay' }, () => 'Arc relay'),
        ]),
        h(NwComboboxSeparator),
        h(NwComboboxEmpty, null, () => 'No endpoints found'),
      ]),
    ]),
})

/** A closed NwAutocomplete: same anchor anatomy as the combobox, text model. */
const AutocompleteView = defineComponent({
  render: () =>
    h(NwAutocomplete, { modelValue: 'Arc district' }, () => [
      h(NwAutocompleteAnchor, null, () => [
        h(NwAutocompleteInput, { 'aria-label': 'Destination' }),
        h(NwAutocompleteCancel),
        h(NwAutocompleteTrigger),
      ]),
      h(NwAutocompleteContent, { 'aria-label': 'Destinations' }, () => [
        h(NwAutocompleteGroup, null, () => [
          h(NwAutocompleteLabel, null, () => 'Zones'),
          h(NwAutocompleteItem, { value: 'Arc district' }, () => 'Arc district'),
        ]),
        h(NwAutocompleteSeparator),
        h(NwAutocompleteEmpty, null, () => 'No destinations found'),
      ]),
    ]),
})

/** NwListbox renders inline, so every part is server-visible. */
const ListboxView = defineComponent({
  render: () =>
    h(NwListbox, { modelValue: 'TLS' }, () => [
      h(NwListboxFilter, { 'aria-label': 'Filter protocols' }),
      h(NwListboxContent, { 'aria-label': 'Connection protocols' }, () => [
        h(NwListboxGroup, null, () => [
          h(NwListboxGroupLabel, null, () => 'Transports'),
          h(NwListboxItem, { value: 'TCP' }, () => 'TCP'),
          h(NwListboxItem, { value: 'TLS' }, () => 'TLS'),
        ]),
      ]),
    ]),
})

test.for([
  { name: 'NwSelect', view: SelectView, marker: 'name="zone" value="arc"' },
  { name: 'NwSelectTrigger', view: SelectView, marker: 'aria-label="Routing zone"' },
  { name: 'NwSelectValue', view: SelectView, marker: 'data-placeholder' },
  { name: 'NwCombobox', view: ComboboxView, marker: 'role="combobox"' },
  { name: 'NwComboboxAnchor', view: ComboboxView, marker: 'relative flex w-full' },
  { name: 'NwComboboxInput', view: ComboboxView, marker: 'aria-label="Endpoint search"' },
  { name: 'NwComboboxCancel', view: ComboboxView, marker: 'aria-label="Clear selection"' },
  { name: 'NwComboboxTrigger', view: ComboboxView, marker: 'aria-label="Show options"' },
  { name: 'NwAutocomplete', view: AutocompleteView, marker: 'value="Arc district"' },
  { name: 'NwAutocompleteAnchor', view: AutocompleteView, marker: 'relative flex w-full' },
  { name: 'NwAutocompleteInput', view: AutocompleteView, marker: 'aria-label="Destination"' },
  { name: 'NwAutocompleteCancel', view: AutocompleteView, marker: 'aria-label="Clear selection"' },
  { name: 'NwAutocompleteTrigger', view: AutocompleteView, marker: 'aria-label="Show options"' },
  { name: 'NwListbox', view: ListboxView, marker: 'class="min-w-0 space-y-2"' },
  { name: 'NwListboxContent', view: ListboxView, marker: 'aria-label="Connection protocols"' },
  { name: 'NwListboxFilter', view: ListboxView, marker: 'aria-label="Filter protocols"' },
  { name: 'NwListboxGroup', view: ListboxView, marker: 'role="group"' },
  { name: 'NwListboxGroupLabel', view: ListboxView, marker: 'Transports' },
  { name: 'NwListboxItem', view: ListboxView, marker: 'role="option"' },
] as { name: string; view: Component; marker: string }[])(
  'renders $name on the server',
  async ({ view, marker }) => {
    const html = await renderFamily(() => h(view))

    expect(html).toContain(marker)
  },
)

test('picker portals defer their dropdown surfaces until the client mounts', async () => {
  for (const view of [SelectView, ComboboxView, AutocompleteView]) {
    const html = await renderFamily(() => h(view))

    expect(html).not.toMatch(
      /role="(listbox|option|group)"|Core zones|Reachable|Zones|No endpoints/,
    )
  }
  // The server markup still carries the pickers' always-visible controls.
  const combobox = await renderFamily(() => h(ComboboxView))
  expect(combobox).toContain('aria-label="Show options"')
  expect(combobox).toContain('aria-label="Clear selection"')
})

test('listbox renders its options on the server', async () => {
  const html = await renderFamily(() => h(ListboxView))

  expect(html).toContain('role="option"')
  expect(html).toContain('TLS')
})
