import { tv } from '../utils/tv.js'
import { tones } from './actions-shared.js'

/** Mirrors @nightwire/css nw-hud: framed panel with a header label, status marker and cut corners. */
export const hudPanel = tv({
  slots: {
    base: 'relative isolate flex min-w-0 flex-col text-fg wrap-anywhere [--_pad:var(--nw-space-4)] [--_status:color-mix(in_oklab,var(--_ink)_45%,var(--nw-fg))] [--nw-edge:var(--nw-line-strong)] [--nw-fill:var(--nw-panel)] [--nw-glow-color:var(--_ink)]',
    header: 'flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line px-(--_pad) py-2.5',
    title: 'm-0 font-display text-lg leading-snug font-semibold',
    status:
      "inline-flex items-baseline gap-1.5 text-xs font-semibold text-(color:--_status) before:size-1.5 before:flex-none before:rotate-45 before:bg-current before:content-['']",
    actions: 'ms-auto inline-flex flex-wrap items-center gap-2',
    body: 'min-w-0 flex-1 p-(--_pad) text-sm leading-normal',
    footer:
      'flex flex-wrap items-center gap-2 border-t border-line px-(--_pad) py-2.5 text-xs text-fg-subtle',
  },
  variants: {
    intent: tones,
    size: {
      xs: { base: '[--_pad:var(--nw-space-2-5)]' },
      sm: { base: '[--_pad:var(--nw-space-3)]' },
      md: {},
      lg: { base: '[--_pad:var(--nw-space-6)]' },
    },
    cut: { true: { base: 'cut' }, false: {} },
    wire: { true: { base: 'wire' }, false: {} },
    scanlines: { true: { base: 'scanlines after:-z-1' } },
    solid: { true: { base: '[--nw-fill:var(--nw-canvas-sunken)]' } },
    alarm: { true: { status: 'motion-safe:before:animate-pulse' } },
    glow: { sm: { base: 'glow-sm' }, md: { base: 'glow-md' }, lg: { base: 'glow-lg' } },
  },
  compoundVariants: [
    {
      cut: false,
      wire: false,
      class: { base: 'rounded-md border border-(color:--nw-edge) bg-(color:--nw-fill) shadow-sm' },
    },
    { cut: false, wire: true, class: { base: 'rounded-md' } },
  ],
  defaultVariants: { intent: 'primary', size: 'md', cut: true, wire: false },
})
