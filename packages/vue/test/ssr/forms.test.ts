import { expect, test } from 'vitest'
import { h } from 'vue'
import {
  NwCheckbox,
  NwCheckboxGroup,
  NwEditable,
  NwEditableArea,
  NwEditableCancelTrigger,
  NwEditableEditTrigger,
  NwEditableInput,
  NwEditablePreview,
  NwEditableSubmitTrigger,
  NwField,
  NwFieldDescription,
  NwFieldError,
  NwFieldLabel,
  NwForm,
  NwInput,
  NwInputGroup,
  NwInputGroupAddon,
  NwLabel,
  NwNumberField,
  NwNumberFieldDecrement,
  NwNumberFieldIncrement,
  NwNumberFieldInput,
  NwPinInput,
  NwPinInputInput,
  NwRadioGroup,
  NwRadioGroupItem,
  NwSlider,
  NwSwitch,
  NwTagGroup,
  NwTagGroupItem,
  NwTagGroupItemDelete,
  NwTagGroupItemText,
  NwTagsInput,
  NwTagsInputClear,
  NwTagsInputInput,
  NwTagsInputItem,
  NwTagsInputItemDelete,
  NwTagsInputItemText,
  NwTextarea,
} from '../../src/components/forms/index.js'
import { renderFamily } from './helpers.js'

test.for([
  {
    name: 'NwLabel',
    node: () => h(NwLabel, { for: 'host' }, () => 'Host'),
    markers: ['for="host"', '>Host</label>'],
  },
  {
    name: 'NwInput',
    node: () => h(NwInput, { modelValue: 'node.example' }, { leading: () => '@' }),
    markers: ['value="node.example"', 'type="text"', '@</span>'],
  },
  {
    name: 'NwInputGroup and NwInputGroupAddon',
    node: () =>
      h(NwInputGroup, null, {
        start: () => 'https://',
        default: () => [h(NwInput), h(NwInputGroupAddon, null, () => '/api')],
      }),
    markers: ['https://</span>', '/api</span>'],
  },
  {
    name: 'NwTextarea',
    node: () => h(NwTextarea, { modelValue: 'Draft note' }),
    markers: ['>Draft note</textarea>', 'rows="3"'],
  },
  {
    name: 'NwField and its parts',
    node: () =>
      h(NwField, { invalid: true, required: true }, () => [
        h(NwFieldLabel, null, () => 'Host'),
        h(NwInput),
        h(NwFieldDescription, null, () => 'Host name only'),
        h(NwFieldError, null, () => 'Host is unreachable'),
      ]),
    markers: ['data-invalid', 'aria-invalid="true"', 'Host name only</p>', 'Host is unreachable'],
  },
  {
    name: 'NwField with label, hint and error props',
    node: () =>
      h(NwField, { label: 'Endpoint', hint: 'Use only the host name', error: 'Required' }),
    markers: ['Endpoint</label>', 'Use only the host name</p>', 'Required</div>'],
  },
  {
    name: 'NwForm',
    node: () => h(NwForm, { layout: 'columns' }, () => h('button', { type: 'submit' }, 'Save')),
    markers: ['<form', 'sm:grid-cols-2'],
  },
  {
    name: 'NwCheckbox',
    node: () => h(NwCheckbox, { label: 'Mirror traffic', modelValue: 'indeterminate' }),
    markers: ['aria-checked="mixed"', 'Mirror traffic</label>'],
  },
  {
    name: 'NwCheckboxGroup',
    node: () =>
      h(NwCheckboxGroup, { defaultValue: ['logs'] }, () =>
        h(NwCheckbox, { value: 'logs', 'aria-label': 'Logs' }),
      ),
    markers: ['role="checkbox"', 'aria-checked="true"'],
  },
  {
    name: 'NwRadioGroup and NwRadioGroupItem',
    node: () =>
      h(NwRadioGroup, { label: 'Default zone', modelValue: 'arc' }, () => [
        h(NwRadioGroupItem, { value: 'arc' }, () => 'Arc'),
        h(NwRadioGroupItem, { value: 'ice' }, () => 'Ice'),
      ]),
    markers: [
      'role="radiogroup"',
      'aria-label="Default zone"',
      'aria-checked="true"',
      'Ice</label>',
    ],
  },
  {
    name: 'NwRadioGroup options',
    node: () => h(NwRadioGroup, { options: [{ value: 'arc', label: 'Arc' }], modelValue: 'arc' }),
    markers: ['Arc</label>'],
  },
  {
    name: 'NwSwitch',
    node: () => h(NwSwitch, { label: 'Automatic retry', modelValue: true }),
    markers: ['role="switch"', 'aria-checked="true"', 'Automatic retry</label>'],
  },
  {
    name: 'NwSlider',
    node: () => h(NwSlider, { modelValue: [20, 70], thumbLabels: ['Minimum', 'Maximum'] }),
    markers: ['role="slider"', 'aria-label="Minimum"', 'aria-label="Maximum"'],
  },
  {
    name: 'NwNumberField default composition',
    node: () => h(NwNumberField, { label: 'Replicas', defaultValue: 3 }),
    markers: ['role="spinbutton"', 'aria-label="Increase"', 'aria-label="Decrease"'],
  },
  {
    name: 'NwNumberField parts',
    node: () =>
      h(NwNumberField, { defaultValue: 3 }, () => [
        h(NwNumberFieldInput, { 'aria-label': 'Custom' }),
        h(NwNumberFieldDecrement, { label: 'Less' }),
        h(NwNumberFieldIncrement, { label: 'More' }),
      ]),
    markers: ['aria-label="Custom"', 'aria-label="Less"', 'aria-label="More"'],
  },
  {
    name: 'NwPinInput and NwPinInputInput',
    node: () =>
      h(NwPinInput, { defaultValue: ['7'] }, () =>
        [0, 1].map((index) => h(NwPinInputInput, { index })),
      ),
    markers: ['value="7"', 'inputmode'],
  },
  {
    name: 'NwTagsInput and its parts',
    node: () =>
      h(NwTagsInput, { defaultValue: ['edge'] }, () => [
        h(NwTagsInputItem, { value: 'edge' }, () => [
          h(NwTagsInputItemText),
          h(NwTagsInputItemDelete),
        ]),
        h(NwTagsInputInput, { 'aria-label': 'Node tags' }),
        h(NwTagsInputClear),
      ]),
    markers: ['edge</span>', 'aria-label="Node tags"', 'aria-label="Clear tags"'],
  },
  {
    name: 'NwEditable and its parts',
    node: () =>
      h(NwEditable, { defaultValue: 'relay-01' }, () => [
        h(NwEditableArea, null, () => [h(NwEditablePreview), h(NwEditableInput)]),
        h(NwEditableEditTrigger),
        h(NwEditableSubmitTrigger),
        h(NwEditableCancelTrigger),
      ]),
    markers: ['relay-01', 'aria-label="Edit"', 'aria-label="Submit"', 'aria-label="Cancel"'],
  },
  {
    name: 'NwTagGroup and its parts',
    node: () =>
      h(NwTagGroup, { 'aria-label': 'Node tags', onRemove: () => undefined }, () =>
        h(NwTagGroupItem, { value: 'edge', textValue: 'edge' }, () => [
          h(NwTagGroupItemText, null, () => 'edge'),
          h(NwTagGroupItemDelete),
        ]),
      ),
    markers: ['role="grid"', 'role="row"', 'aria-label="Remove"'],
  },
])('renders $name on the server', async ({ node, markers }) => {
  const html = await renderFamily(node)

  for (const marker of markers) expect(html).toContain(marker)
})
