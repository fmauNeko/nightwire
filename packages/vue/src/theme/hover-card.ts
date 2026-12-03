import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/tv.js'
import { floatingArrow, floatingGlass, floatingSurface } from './overlays.js'

/** An 18rem floating card previewing the hovered or focused link. */
export const hoverCard = tv({
  slots: {
    content: [floatingSurface, 'w-72 max-w-[calc(100vw-2rem)] p-4'],
    arrow: floatingArrow,
  },
  variants: {
    variant: {
      solid: {},
      glass: { content: floatingGlass, arrow: 'fill-glass' },
    },
  },
  defaultVariants: { variant: 'solid' },
})

export type HoverCardVariants = VariantProps<typeof hoverCard>
