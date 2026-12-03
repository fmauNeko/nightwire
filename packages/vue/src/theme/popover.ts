import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/tv.js'
import { dismissButton, floatingArrow, floatingGlass, floatingSurface } from './overlays.js'

/** Cut-corner floating panel on the popover layer, so it also opens above a dialog. */
export const popover = tv({
  slots: {
    content: [floatingSurface, 'w-max min-w-64 max-w-[min(24rem,calc(100vw-2rem))] px-4 py-3'],
    arrow: floatingArrow,
    close: `absolute end-2 top-2 z-10 size-7 [&_svg]:size-3.5 ${dismissButton}`,
  },
  variants: {
    size: {
      sm: { content: 'min-w-48 px-3 py-2 text-xs' },
      md: {},
      lg: { content: 'min-w-88 max-w-[min(32rem,calc(100vw-2rem))]' },
    },
    variant: {
      solid: {},
      glass: { content: floatingGlass, arrow: 'fill-glass' },
    },
    showClose: {
      true: { content: 'pe-10' },
      false: {},
    },
  },
  defaultVariants: { size: 'md', variant: 'solid', showClose: false },
})

export type PopoverVariants = VariantProps<typeof popover>
