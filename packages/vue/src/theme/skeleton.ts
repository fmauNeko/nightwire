import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/tv.js'

export const skeleton = tv({
  base: 'pointer-events-none relative block select-none overflow-hidden rounded-md bg-panel-hover text-transparent',
  variants: {
    shape: {
      block: 'min-h-4 w-full',
      text: 'h-[1em] w-full rounded-sm',
      line: 'h-4 w-full rounded-sm',
      circle: 'size-10 shrink-0 rounded-full',
      rect: 'aspect-video w-full rounded-none [clip-path:var(--nw-cut-path)]',
    },
    animated: {
      true: 'bg-[linear-gradient(90deg,transparent_0%,color-mix(in_oklab,var(--nw-primary)_12%,transparent)_50%,transparent_100%)] bg-size-[200%_100%] motion-safe:animate-shimmer',
    },
  },
  defaultVariants: { shape: 'block', animated: true },
})

export type NwSkeletonShape = NonNullable<VariantProps<typeof skeleton>['shape']>
