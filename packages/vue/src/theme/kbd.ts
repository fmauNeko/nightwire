import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/tv.js'

export const kbd = tv({
  base: 'inline-flex select-none items-center justify-center whitespace-nowrap rounded-sm border border-b-2 border-line-strong bg-canvas-sunken px-[0.35em] align-middle font-mono leading-none font-medium text-fg transition-[color,border-color,box-shadow] motion-reduce:transition-none',
  variants: {
    size: {
      sm: 'h-5 min-w-5 text-2xs',
      md: 'h-6 min-w-6 text-xs',
      lg: 'h-8 min-w-8 text-sm',
    },
    highlight: {
      true: 'border-[color:color-mix(in_oklab,var(--nw-primary)_60%,var(--nw-line-strong))] text-[color:color-mix(in_oklab,var(--nw-primary)_var(--nw-soft-ink,100%),var(--nw-fg))] glow-sm [--nw-glow-color:var(--nw-primary)]',
    },
  },
  defaultVariants: { size: 'md' },
})

export type NwKbdSize = NonNullable<VariantProps<typeof kbd>['size']>
