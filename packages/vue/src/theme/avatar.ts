import { tv } from '../utils/tv.js'

/** Variant classes for Avatar rendering. */
export const avatar = tv({
  base: 'inline-grid shrink-0 place-items-center overflow-hidden rounded-full border border-line bg-panel-active text-fg',
  variants: {
    size: {
      xs: 'size-7 text-xs',
      sm: 'size-8 text-sm',
      md: 'size-10 text-base',
      lg: 'size-12 text-lg',
    },
  },
  defaultVariants: { size: 'md' },
})

/** Slot classes for NwAvatar. */
export const avatarSlots = {
  image: 'size-full object-cover',
  fallback: 'font-semibold',
} as const
