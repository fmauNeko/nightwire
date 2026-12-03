import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/index.js'
import { quietButton } from './forms-shared.js'
import { focus } from './shared.js'
import { input } from './input.js'

export const editable = tv({
  slots: {
    root: 'flex min-w-0 flex-wrap items-center gap-2',
    area: 'min-w-0 flex-1',
    preview: [
      'block min-h-10 cursor-text rounded-md border border-dashed border-transparent px-3 py-2 text-sm text-fg hover:border-line-strong hover:bg-panel data-disabled:cursor-not-allowed data-disabled:hover:border-transparent data-disabled:hover:bg-transparent data-empty:text-fg-muted',
      focus,
    ],
    trigger: quietButton,
  },
})

export const editableInput = tv({ extend: input })

export type EditableVariants = VariantProps<typeof editableInput>
