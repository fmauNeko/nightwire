import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/index.js'

/** Joins inputs and addons into one bar; a focused input rises above its neighbours. */
export const inputGroup = tv({
  slots: {
    root: 'isolate flex w-full min-w-0 items-stretch *:rounded-none [&>:first-child]:rounded-s-md [&>:last-child]:rounded-e-md [&>:not(:first-child)]:-ms-px [&_input]:min-w-0 [&_input]:flex-1 [&_input:focus-visible]:relative [&_input:focus-visible]:z-10',
    addon:
      'inline-flex shrink-0 items-center gap-1.5 border border-line-strong bg-panel px-3 font-mono text-2xs tracking-wider whitespace-nowrap text-fg-muted uppercase [&_svg]:size-4',
  },
  variants: {
    size: {
      xs: { root: '[&_input]:h-7' },
      sm: { root: '[&_input]:h-8' },
      md: { root: '[&_input]:h-10' },
      lg: { root: '[&_input]:h-12' },
    },
  },
  defaultVariants: { size: 'md' },
})

export type InputGroupVariants = VariantProps<typeof inputGroup>
