import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/index.js'
import { entry } from './shared.js'

/** Text entry: the wire edge lights up on keyboard focus unless the value is invalid. */
export const input = tv({
  extend: entry,
  base: 'block h-10 cursor-text appearance-none bg-canvas-subtle py-0 font-sans caret-primary [--nw-fill:var(--nw-canvas-subtle)] [--nw-glow-color:var(--nw-primary)] hover:border-line-bright focus-visible:glow-sm not-aria-invalid:focus-visible:wire aria-invalid:[--nw-glow-color:var(--nw-danger)] read-only:bg-canvas read-only:[--nw-fill:var(--nw-canvas)] disabled:border-line disabled:bg-canvas-sunken disabled:text-fg-disabled disabled:shadow-none',
  variants: {
    size: { xs: 'h-7', sm: 'h-8', md: 'h-10', lg: 'h-12' },
    leading: { true: 'ps-9' },
    trailing: { true: 'pe-9' },
  },
  defaultVariants: { size: 'md' },
})

/** Icon or text pinned inside the start or end edge of an input. */
export const inputAdornment = tv({
  base: 'pointer-events-none absolute inset-y-0 flex items-center px-3 font-mono text-xs text-fg-subtle [&_svg]:size-4',
  variants: { side: { leading: 'start-0', trailing: 'end-0' } },
})

export type InputVariants = VariantProps<typeof input>
