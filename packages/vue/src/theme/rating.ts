import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/tv.js'
import { focus } from './shared.js'

const lit = 'text-warning [--nw-glow-color:var(--nw-warning)] [&>svg]:fill-current'

export const rating = tv({
  slots: {
    base: 'inline-flex items-center gap-0.5',
    item: 'inline-flex',
    star: `relative inline-flex shrink-0 items-center justify-center rounded-xs border-0 bg-transparent p-0 text-fg-faint transition-colors motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-55 data-[state=active]:text-warning data-[state=active]:[filter:drop-shadow(0_0_4px_color-mix(in_oklab,var(--nw-warning)_calc(60%*var(--nw-glow-strength)),transparent))] [&>svg]:size-full [&>svg]:fill-none data-[state=active]:[&>svg]:fill-current ${focus}`,
    empty: 'text-fg-faint [&>svg]:size-full [&>svg]:fill-none',
    fill: `absolute inset-y-0 start-0 overflow-hidden ${lit} [&>svg]:size-full [&>svg]:max-w-none`,
  },
  variants: {
    size: {
      sm: { star: 'size-4', empty: 'size-4', fill: 'size-4' },
      md: { star: 'size-6', empty: 'size-6', fill: 'size-6' },
      lg: { star: 'size-8', empty: 'size-8', fill: 'size-8' },
    },
    interactive: { true: { star: 'cursor-pointer hover:text-warning' } },
  },
  defaultVariants: { size: 'md', interactive: true },
})

export type NwRatingSize = NonNullable<VariantProps<typeof rating>['size']>
