import { tv } from '../utils/tv.js'

export const aspectRatio = tv({
  base: 'relative w-full overflow-hidden rounded-md bg-canvas-sunken [&>img]:size-full [&>img]:object-cover [&>video]:size-full [&>video]:object-cover',
  variants: {
    cut: { true: 'rounded-none [clip-path:var(--nw-cut-path)]' },
  },
})
