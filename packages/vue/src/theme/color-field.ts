import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/index.js'

/** Hex or channel entry: mono figures, wire edge on focus, danger edge when invalid. */
export const colorField = tv({
  slots: {
    root: 'min-w-0',
    input: [
      'block w-full min-w-0 cursor-text rounded-md border border-line-strong bg-canvas-subtle',
      '[--nw-fill:var(--nw-canvas-subtle)] [--nw-glow-color:var(--nw-primary)]',
      'font-mono text-fg tabular-nums caret-primary outline-none placeholder:text-fg-subtle',
      'transition-colors duration-150 ease-standard',
      'read-only:bg-canvas read-only:[--nw-fill:var(--nw-canvas)]',
      'hover:border-line-bright focus-visible:wire focus-visible:glow-sm',
      'aria-invalid:border-danger aria-invalid:[--nw-glow-color:var(--nw-danger)]',
      'disabled:cursor-not-allowed disabled:border-line disabled:bg-canvas-sunken disabled:text-fg-disabled',
      'motion-reduce:transition-none',
    ].join(' '),
  },
  variants: {
    size: {
      sm: { input: 'h-8 px-2.5 text-xs' },
      md: { input: 'h-10 px-3 text-sm' },
      lg: { input: 'h-12 px-4 text-base' },
    },
  },
  defaultVariants: { size: 'md' },
})

export type ColorFieldVariants = VariantProps<typeof colorField>
