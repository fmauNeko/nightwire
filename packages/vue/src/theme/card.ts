import { tv } from '../utils/tv.js'
import { focus } from './shared.js'

export const card = tv({
  slots: {
    base: 'relative flex min-w-0 flex-col rounded-lg text-fg [--nw-edge:var(--nw-line)] [--nw-fill:var(--nw-panel)] [--nw-glow-color:var(--nw-primary)]',
    header: 'flex flex-col gap-1 px-5 pt-5',
    title: 'm-0 font-display text-lg leading-tight font-semibold tracking-tight text-fg',
    description: 'm-0 text-sm leading-normal text-fg-muted',
    content: 'flex-1 p-5 text-sm leading-normal [[data-slot=card-header]+&]:pt-4',
    footer: 'flex flex-wrap items-center gap-2 px-5 pb-5',
  },
  variants: {
    variant: {
      default: {},
      flat: { base: '[--nw-fill:var(--nw-canvas-subtle)]' },
      glass: { base: 'backdrop-blur-md [--nw-fill:var(--nw-glass)]' },
      interactive: {
        base: `cursor-pointer no-underline transition-[filter,box-shadow,translate] duration-200 ease-standard hover:[--nw-edge:color-mix(in_oklab,var(--nw-primary)_55%,var(--nw-line))] hover:[--nw-fill:var(--nw-panel-hover)] hover:glow-sm active:[--nw-fill:var(--nw-panel-active)] motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 ${focus}`,
      },
    },
    selected: { true: { base: 'glow-sm [--nw-edge:var(--nw-primary)]' } },
    cut: { true: { base: 'cut' }, false: {} },
    wire: { true: { base: 'wire' }, false: {} },
    glow: { sm: { base: 'glow-sm' }, md: { base: 'glow-md' }, lg: { base: 'glow-lg' } },
  },
  compoundVariants: [
    {
      cut: false,
      wire: false,
      class: { base: 'border border-(color:--nw-edge) bg-(color:--nw-fill) shadow-sm' },
    },
  ],
  defaultVariants: { variant: 'default', cut: false, wire: false },
})
