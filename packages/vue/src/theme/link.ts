import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/tv.js'
import { focus } from './shared.js'

export const link = tv({
  base: `inline cursor-pointer rounded-xs underline decoration-1 underline-offset-[0.2em] transition-[color,text-decoration-color,text-shadow] [--nw-glow-color:var(--nw-link)] hover:text-glow aria-disabled:pointer-events-none aria-disabled:text-fg-disabled aria-disabled:no-underline motion-reduce:transition-none ${focus}`,
  variants: {
    variant: {
      default: 'text-link decoration-link/40 hover:decoration-link',
      muted: 'text-fg-muted decoration-fg-muted/40 hover:text-link hover:decoration-link',
      subtle: 'text-link decoration-transparent hover:decoration-link',
    },
  },
  defaultVariants: { variant: 'default' },
})

export type NwLinkVariant = NonNullable<VariantProps<typeof link>['variant']>
