import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/index.js'
import { removeButton } from './forms-shared.js'

/** Entry box holding chamfered tags; the box takes the wire edge while its input has focus. */
export const tagsInput = tv({
  slots: {
    root: 'flex min-w-0 flex-wrap items-center gap-1.5 rounded-md border border-line-strong bg-canvas-subtle p-1.5 text-sm text-fg [--nw-fill:var(--nw-canvas-subtle)] [--nw-glow-color:var(--nw-primary)] hover:border-line-bright data-disabled:opacity-55 data-focused:wire data-focused:glow-sm data-invalid:border-danger',
    item: 'cut inline-flex min-h-6 max-w-full items-center gap-0.5 ps-2 text-sm text-fg [--nw-cut:0.375rem] [--nw-edge:color-mix(in_oklab,var(--nw-primary)_45%,transparent)] [--nw-fill:var(--nw-primary-soft)] data-disabled:opacity-55 data-[state=active]:glow-sm data-[state=active]:[--nw-edge:var(--nw-primary)]',
    text: 'truncate',
    delete: removeButton,
    input:
      'h-7 min-w-16 flex-1 bg-transparent px-1 text-fg caret-primary outline-none placeholder:text-fg-muted disabled:cursor-not-allowed',
    clear: [removeButton, 'size-7 [&_svg]:size-4'],
  },
  variants: {
    size: {
      sm: { root: 'min-h-8 text-xs', input: 'h-5' },
      md: { root: 'min-h-10' },
      lg: { root: 'min-h-12 text-base', input: 'h-8' },
    },
  },
  defaultVariants: { size: 'md' },
})

export type TagsInputVariants = VariantProps<typeof tagsInput>
