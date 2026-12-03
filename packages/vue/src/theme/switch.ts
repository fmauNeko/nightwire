import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/index.js'
import { choice } from './forms-shared.js'

/** Chamfered track with a square thumb; the checked track fills and glows in the intent ink. */
export const switchTheme = tv({
  extend: choice,
  slots: {
    base: 'cut inline-flex items-center [--nw-cut:0.375rem] [--nw-edge:var(--nw-line-strong)] [--nw-fill:var(--nw-panel-active)] hover:[--nw-edge:var(--nw-line-bright)] data-[state=checked]:glow-sm data-[state=checked]:[--nw-edge:var(--_ink)] data-[state=checked]:[--nw-fill:var(--_ink)] aria-invalid:[--nw-edge:var(--nw-danger)]',
    thumb:
      'pointer-events-none relative z-2 block rounded-xs bg-fg-muted shadow-sm data-[state=checked]:bg-(color:--_on) motion-safe:transition-transform motion-safe:duration-200',
  },
  variants: {
    size: {
      sm: {
        base: 'h-4.5 w-8 p-0.75',
        thumb:
          'size-3 data-[state=checked]:translate-x-3.5 rtl:data-[state=checked]:-translate-x-3.5',
      },
      md: {
        base: 'h-5.5 w-10 p-1',
        thumb:
          'size-3.5 data-[state=checked]:translate-x-4.5 rtl:data-[state=checked]:-translate-x-4.5',
      },
      lg: {
        base: 'h-7 w-13 p-1.25',
        thumb:
          'size-4.5 data-[state=checked]:translate-x-6 rtl:data-[state=checked]:-translate-x-6',
      },
    },
  },
  defaultVariants: { size: 'md' },
})

export type SwitchVariants = VariantProps<typeof switchTheme>
