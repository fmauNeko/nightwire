import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/index.js'
import { selection, selectionInput } from './selection.js'

/** NwListbox: an always-visible scrolling list instead of a portal. */
export const listbox = tv({
  extend: selection,
  slots: {
    root: 'min-w-0 space-y-2',
    content:
      'max-h-72 overflow-auto p-1 [scrollbar-color:var(--nw-line-strong)_transparent] [scrollbar-width:thin]',
  },
})
export const listboxFilter = tv({ extend: selectionInput })
export type ListboxVariants = VariantProps<typeof listboxFilter>
