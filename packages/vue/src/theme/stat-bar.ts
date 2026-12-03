import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/tv.js'
import { tones } from './actions-shared.js'

/** Segmented, chamfered meter read like a HUD gauge. */
export const statBar = tv({
  slots: {
    base: 'flex min-w-0 items-center gap-2.5 font-mono text-xs leading-none tracking-wide text-fg-muted [--nw-glow-color:var(--_ink)]',
    label:
      'inline-flex items-center gap-1 font-medium tracking-wider text-fg-subtle uppercase [&>svg]:size-3.5 [&>svg]:shrink-0 [&>svg]:text-(color:--_ink)',
    meter:
      'relative block min-w-12 flex-1 overflow-hidden bg-panel-active [--nw-cut:3px] [clip-path:var(--nw-cut-path)] [mask-image:repeating-linear-gradient(to_right,#000_0,#000_calc(100%/var(--nw-segments,10)_-_2px),transparent_calc(100%/var(--nw-segments,10)_-_2px),transparent_calc(100%/var(--nw-segments,10)))]',
    fill: 'absolute inset-y-0 start-0 w-[calc(var(--nw-value,0)*1%)] max-w-full bg-(color:--_ink) bg-[linear-gradient(180deg,color-mix(in_oklab,var(--_ink)_70%,var(--nw-fg))_0%,var(--_ink)_45%,color-mix(in_oklab,var(--_ink)_80%,var(--nw-canvas-sunken))_100%)] transition-[width] duration-300 ease-out motion-reduce:transition-none',
    value: 'text-end font-semibold text-fg tabular-nums',
  },
  variants: {
    intent: tones,
    size: {
      sm: { base: 'text-2xs', meter: 'h-1.5' },
      md: { meter: 'h-2' },
      lg: { base: 'text-sm', meter: 'h-3' },
    },
    glow: { true: { value: 'text-(color:--_ink) text-glow' } },
    critical: {
      true: {
        fill: 'motion-safe:animate-pulse',
        value: 'text-danger text-glow [--nw-glow-color:var(--nw-danger)]',
      },
    },
  },
  defaultVariants: { intent: 'primary', size: 'md' },
})

export type NwStatBarSize = NonNullable<VariantProps<typeof statBar>['size']>
