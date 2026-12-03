import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/index.js'
import { focus } from './shared.js'

/** Slot recipes shared by every calendar-shaped family member (NwCalendar, pickers, period grids). */
export const calendar = tv({
  slots: {
    root: 'w-fit max-w-full space-y-4 font-sans text-fg',
    header: 'flex items-center justify-between gap-2',
    heading: 'font-display text-base font-semibold text-fg',
    nav: `inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-sm text-fg-muted hover:bg-panel-hover active:bg-panel-active disabled:pointer-events-none disabled:text-fg-disabled ${focus} focus-visible:glow-sm`,
    months: 'flex flex-wrap gap-6',
    grid: 'border-collapse select-none text-sm',
    gridHead: '',
    gridBody: '',
    gridRow: '',
    headCell: 'h-8 w-9 text-center font-mono text-2xs uppercase tracking-wider text-fg-subtle',
    cell: 'p-0 text-center',
    cellTrigger: `relative flex size-9 cursor-pointer items-center justify-center rounded-sm tabular-nums text-fg hover:bg-panel-hover active:bg-panel-active data-outside-view:text-fg-faint data-disabled:pointer-events-none data-disabled:text-fg-disabled data-unavailable:text-fg-disabled data-unavailable:line-through data-[today]:outline-1 data-[today]:outline-primary data-[today]:-outline-offset-2 data-selected:bg-primary data-selected:text-on-primary data-selected:glow-sm ${focus} focus-visible:z-10`,
  },
})
export type CalendarVariants = VariantProps<typeof calendar>
