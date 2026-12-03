import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/index.js'
import { selection, selectionInput } from './selection.js'

/** Combobox input leaves room for the clear and chevron buttons in the anchor. */
export const comboboxInput = tv({ extend: selectionInput, base: 'pe-18' })

const anchorButton =
  'flex size-7 items-center justify-center rounded-sm text-fg-subtle hover:bg-panel-hover hover:text-fg active:bg-panel-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:text-fg-disabled data-disabled:pointer-events-none data-disabled:text-fg-disabled [&>svg]:size-4'

/** NwCombobox: an anchored input with a popper dropdown. */
export const combobox = tv({
  extend: selection,
  slots: {
    trigger: `absolute end-1 ${anchorButton}`,
    cancel: `absolute end-9 ${anchorButton}`,
    content:
      'max-h-(--reka-combobox-content-available-height) min-w-(--reka-combobox-trigger-width)',
  },
})
export type ComboboxVariants = VariantProps<typeof comboboxInput>
