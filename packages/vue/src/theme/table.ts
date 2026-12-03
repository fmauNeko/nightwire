import { tv } from '../utils/tv.js'
import { focus } from './shared.js'

export const table = tv({
  slots: {
    wrapper: `relative w-full max-w-full overflow-x-auto rounded-md border border-line ${focus}`,
    base: 'w-full border-collapse border-spacing-0 text-start text-sm leading-snug text-fg tabular-nums [--_px:0.75rem] [--_py:0.625rem]',
    header: 'bg-panel',
    body: '',
    footer: 'font-medium text-fg-muted [&_td]:border-t [&_td]:border-b-0 [&_td]:border-line-strong',
    row: 'transition-colors motion-reduce:transition-none data-selected:bg-primary-soft data-selected:[&>*:first-child]:shadow-[inset_2px_0_0_var(--nw-primary)]',
    head: 'border-b border-line-strong px-(--_px) py-(--_py) text-start font-mono text-2xs font-medium tracking-wider whitespace-nowrap text-fg-subtle uppercase aria-[sort=ascending]:text-fg aria-[sort=descending]:text-fg',
    cell: 'border-b border-line px-(--_px) py-(--_py) align-middle',
    caption:
      'caption-top border-b border-line px-(--_px) py-2 text-start font-display font-semibold text-fg',
    sortIcon: 'size-3.5 shrink-0',
  },
  variants: {
    striped: { true: { body: '[&>tr:nth-child(even)>*]:bg-canvas-subtle' } },
    hover: { true: { body: '[&>tr:hover>*]:bg-panel-hover' } },
    compact: { true: { base: 'text-xs [--_px:0.5rem] [--_py:0.25rem]' } },
  },
})
