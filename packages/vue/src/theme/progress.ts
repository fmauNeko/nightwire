import { tv } from '../utils/tv.js'
import { tones } from './actions-shared.js'

export const progress = tv({
  slots: {
    base: 'relative block w-full overflow-hidden rounded-xs border border-line bg-canvas-sunken align-middle [--nw-glow-color:var(--_ink)]',
    indicator:
      'h-full w-(--_progress) bg-(color:--_ink) shadow-[0_0_10px_color-mix(in_oklab,var(--_ink)_calc(75%*var(--nw-glow-strength)),transparent)] transition-[width] duration-300 ease-out motion-reduce:transition-none',
  },
  variants: {
    intent: tones,
    size: {
      xs: { base: 'h-1 border-0' },
      sm: { base: 'h-1.5' },
      md: { base: 'h-2' },
      lg: { base: 'h-3' },
    },
    glow: { true: { base: 'glow-sm' } },
    indeterminate: {
      true: {
        indicator:
          'w-full bg-transparent bg-[linear-gradient(90deg,transparent_0%,color-mix(in_oklab,var(--_ink)_60%,transparent)_40%,var(--_ink)_50%,color-mix(in_oklab,var(--_ink)_60%,transparent)_60%,transparent_100%)] bg-size-[200%_100%] motion-safe:animate-shimmer motion-reduce:bg-none motion-reduce:bg-[color:color-mix(in_oklab,var(--_ink)_60%,transparent)]',
      },
    },
  },
  defaultVariants: { intent: 'primary', size: 'md' },
})
