import type { VariantProps } from 'tailwind-variants'
import { cn, tv } from '../utils/index.js'
import { focus, option, panel } from './shared.js'

/**
 * Input well shared by picker triggers, combobox and autocomplete inputs, and listbox filters.
 * Mirrors the NwInput well: line edge, quiet disabled state, ring + glow focus.
 */
export const selectionInput = tv({
  base: [
    'box-border w-full min-w-0 cursor-text rounded-md border border-line-strong bg-canvas font-sans font-normal text-fg caret-primary placeholder:text-fg-muted',
    `hover:border-line-bright ${focus} focus-visible:glow-sm`,
    'disabled:cursor-not-allowed disabled:border-line disabled:bg-canvas-sunken disabled:text-fg-disabled',
    'data-disabled:cursor-not-allowed data-disabled:border-line data-disabled:bg-canvas-sunken data-disabled:text-fg-disabled',
    'aria-invalid:border-danger aria-invalid:caret-danger motion-reduce:transition-none',
  ],
  variants: {
    size: {
      xs: 'h-7 px-2 text-xs',
      sm: 'h-8 px-2.5 text-xs',
      md: 'h-10 px-3 text-sm',
      lg: 'h-12 px-4 text-base',
    },
    invalid: {
      true: 'border-danger caret-danger focus-visible:outline-danger focus-visible:glow-danger',
    },
  },
  defaultVariants: { size: 'md' },
})

export type SelectionInputVariants = VariantProps<typeof selectionInput>

/**
 * Slot recipes shared by every picker of the family. Dropdown panels take the cut-corner
 * Nightwire surface; highlighted options keep a primary accent bar next to the soft wash.
 */
export const selection = tv({
  slots: {
    root: 'min-w-0',
    anchor: 'relative flex w-full min-w-0 items-center',
    content: cn(
      panel,
      'cut min-w-48 overflow-hidden p-0 outline-none [--nw-cut:var(--nw-space-3)] [--nw-edge:var(--nw-line-strong)] [--nw-fill:var(--nw-panel)] data-[state=open]:animate-zoom-in data-[state=closed]:animate-zoom-out motion-reduce:animate-none',
    ),
    viewport:
      'max-h-72 p-1 [scrollbar-color:var(--nw-line-strong)_transparent] [scrollbar-width:thin]',
    item: cn(
      option,
      'relative select-none justify-start py-1 ps-3 pe-9 text-start before:absolute before:inset-y-1 before:start-0 before:w-0.5 before:rounded-full before:bg-primary before:opacity-0 data-highlighted:bg-primary-soft data-highlighted:before:opacity-100 data-disabled:cursor-not-allowed data-disabled:text-fg-disabled motion-reduce:transition-none',
    ),
    indicator:
      'absolute end-3 inline-flex size-4 items-center justify-center text-primary [&>svg]:size-4',
    group: 'flex flex-col',
    label:
      'select-none px-3 pt-2 pb-1 font-mono text-2xs font-medium tracking-wider text-fg-subtle uppercase',
    separator: 'my-1 h-px bg-line',
    scrollButton:
      'flex h-6 cursor-default items-center justify-center bg-panel text-fg-subtle [&>svg]:size-4',
    icon: 'size-4 shrink-0 text-fg-subtle',
    empty: 'px-3 py-6 text-center text-sm text-fg-muted',
    value: 'min-w-0 truncate',
  },
})
