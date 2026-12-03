import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/index.js'
import { selection, selectionInput } from './selection.js'

export { selectionInput } from './selection.js'

/** NwSelect: the trigger reads like an input well with a trailing chevron. */
export const select = tv({
  extend: selection,
  slots: {
    trigger:
      'flex cursor-pointer items-center justify-between gap-2 text-start data-placeholder:text-fg-subtle [&>span]:min-w-0 [&>span]:truncate',
  },
})
export type SelectVariants = VariantProps<typeof selectionInput>
