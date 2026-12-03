import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/tv.js'
import { intents } from './shared.js'

/** Nightwire glow text: the intent ink with its own neon halo, or the wire gradient. */
export const neonText = tv({
  base: 'font-display text-(color:--_ink) [--nw-glow-color:var(--_ink)]',
  variants: {
    intent: intents,
    glow: {
      text: 'text-glow',
      halo: '[filter:drop-shadow(0_0_8px_color-mix(in_oklab,var(--_ink)_calc(55%*var(--nw-glow-strength)),transparent))]',
      none: '',
    },
    wire: { true: 'text-wire [--nw-glow-color:var(--nw-primary)]' },
    glitch: { true: 'glitch' },
  },
  compoundVariants: [
    {
      wire: true,
      glow: 'text',
      class:
        '[text-shadow:none] [filter:drop-shadow(0_0_6px_color-mix(in_oklab,var(--nw-primary)_calc(55%*var(--nw-glow-strength)),transparent))]',
    },
  ],
  defaultVariants: { intent: 'primary', glow: 'text' },
})

export type NwNeonTextGlow = NonNullable<VariantProps<typeof neonText>['glow']>
