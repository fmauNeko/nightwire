import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/index.js'
import { combobox, comboboxInput } from './combobox.js'

/** NwAutocomplete: a combobox whose model is the typed text. */
export const autocomplete = tv({ extend: combobox })
export const autocompleteInput = tv({ extend: comboboxInput })
export type AutocompleteVariants = VariantProps<typeof autocompleteInput>
