import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/tv.js'
import { inkHalo, tones } from './actions-shared.js'

/** A chamfer-square frame whose leading edge carries the ink. */
export const spinner = tv({
  base: `inline-block shrink-0 rounded-xs border-solid border-(color:--_track) border-t-(color:--_ink) align-middle [--_track:color-mix(in_oklab,var(--_ink)_22%,transparent)] motion-safe:animate-spin ${inkHalo}`,
  variants: {
    size: {
      xs: 'size-3 border-[1.5px]',
      sm: 'size-4 border-2',
      md: 'size-5 border-2',
      lg: 'size-8 border-3',
      xl: 'size-12 border-4',
    },
    intent: { current: '[--_ink:currentColor]', ...tones },
  },
  defaultVariants: { size: 'md', intent: 'current' },
})

export type NwSpinnerSize = NonNullable<VariantProps<typeof spinner>['size']>
export type NwSpinnerIntent = NonNullable<VariantProps<typeof spinner>['intent']>
