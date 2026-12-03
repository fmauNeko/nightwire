import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/tv.js'
import { interactive } from './shared.js'

export const toggle = tv({
  base: `inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap rounded-md border border-transparent font-semibold leading-none text-fg-muted transition-[background-color,border-color,color,box-shadow] motion-reduce:transition-none [--nw-glow-color:var(--nw-primary)] hover:bg-panel-hover hover:text-fg data-[state=on]:bg-primary-soft data-[state=on]:text-[color:color-mix(in_oklab,var(--nw-primary)_var(--nw-soft-ink,100%),var(--nw-fg))] data-[state=on]:glow-sm [&>svg]:size-[1.125em] [&>svg]:shrink-0 ${interactive}`,
  variants: {
    variant: {
      default: 'bg-transparent',
      outline: 'border-line-strong hover:border-line-bright data-[state=on]:border-primary',
    },
    size: {
      xs: 'h-7 min-w-7 px-2 text-xs',
      sm: 'h-8 min-w-8 px-2.5 text-sm',
      md: 'h-10 min-w-10 px-3 text-sm',
      lg: 'h-12 min-w-12 px-4 text-base',
    },
  },
  defaultVariants: { variant: 'default', size: 'md' },
})

export type NwToggleVariant = NonNullable<VariantProps<typeof toggle>['variant']>
export type NwToggleSize = NonNullable<VariantProps<typeof toggle>['size']>
