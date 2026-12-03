import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/index.js'

/**
 * Segment field recipe shared by NwDateField, NwTimeField and their range variants. The wire edge
 * lights up on keyboard focus; an invalid field glows in the danger color instead.
 */
export const dateField = tv({
  slots: {
    root: 'inline-flex min-w-0 items-center rounded-md border border-line-strong bg-canvas-subtle font-sans text-fg tabular-nums [--nw-fill:var(--nw-canvas-subtle)] [--nw-glow-color:var(--nw-primary)] hover:border-line-bright focus-within:border-primary focus-within:glow-sm not-aria-invalid:focus-within:wire aria-invalid:border-danger aria-invalid:[--nw-glow-color:var(--nw-danger)] data-disabled:cursor-not-allowed data-disabled:border-line data-disabled:bg-canvas-sunken data-disabled:text-fg-disabled data-disabled:shadow-none motion-reduce:transition-none',
    input:
      'inline-block min-w-px rounded-xs px-0.5 not-data-[reka-date-field-segment=literal]:-my-1 not-data-[reka-date-field-segment=literal]:min-w-6 not-data-[reka-date-field-segment=literal]:py-1 not-data-[reka-date-field-segment=literal]:text-center caret-primary text-fg data-placeholder:text-fg-subtle data-disabled:text-fg-disabled focus:bg-primary focus:text-on-primary focus:outline-none selection:bg-secondary/35 selection:text-fg',
    separator: 'px-2 text-fg-subtle',
  },
  variants: {
    size: {
      sm: { root: 'h-8 px-2.5 text-xs' },
      md: { root: 'h-10 px-3 text-sm' },
      lg: { root: 'h-12 px-4 text-base' },
    },
    invalid: {
      true: {
        root: 'border-danger focus-within:border-danger',
      },
    },
  },
  defaultVariants: { size: 'md' },
})
export type DateFieldVariants = VariantProps<typeof dateField>
