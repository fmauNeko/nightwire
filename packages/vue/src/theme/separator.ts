import { tv } from '../utils/tv.js'

export const separator = tv({
  slots: {
    base: 'shrink-0 border-0',
    label:
      'shrink-0 font-mono text-2xs leading-none font-medium tracking-widest text-fg-subtle uppercase',
    line: 'flex-1 bg-line',
  },
  variants: {
    orientation: {
      horizontal: { base: 'w-full', line: 'h-px' },
      vertical: { base: 'min-h-4 self-stretch', line: 'w-px' },
    },
    labelled: { true: { base: 'flex items-center gap-3' }, false: { base: 'bg-line' } },
    wire: { true: {}, false: {} },
  },
  compoundVariants: [
    { labelled: false, orientation: 'horizontal', class: { base: 'h-px' } },
    { labelled: false, orientation: 'vertical', class: { base: 'w-px' } },
    {
      wire: true,
      labelled: false,
      class: { base: 'bg-wire glow-sm [--nw-glow-color:var(--nw-primary)]' },
    },
    {
      wire: true,
      labelled: true,
      class: {
        line: 'bg-wire',
        label:
          'text-[color:color-mix(in_oklab,var(--nw-primary)_var(--nw-soft-ink,100%),var(--nw-fg))] text-glow [--nw-glow-color:var(--nw-primary)]',
      },
    },
  ],
  defaultVariants: { orientation: 'horizontal', labelled: false, wire: false },
})
