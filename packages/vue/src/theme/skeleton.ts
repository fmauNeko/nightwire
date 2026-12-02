import { tv } from '../utils/tv.js'

/** Variant classes for Skeleton rendering. */
export const skeleton = tv({
  base: 'block bg-panel-active motion-safe:animate-pulse',
  variants: {
    shape: {
      line: 'h-4 w-full rounded-sm',
      circle: 'size-10 rounded-full',
      block: 'h-24 w-full rounded-md',
    },
  },
  defaultVariants: { shape: 'line' },
})
