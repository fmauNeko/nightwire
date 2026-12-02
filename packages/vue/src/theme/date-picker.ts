import { interactive } from './shared.js'

/** Reusable keyboard control for DatePicker navigation. */
export const arrow = `grid size-8 shrink-0 place-items-center rounded-sm hover:bg-panel-hover ${interactive}`

/** Slot classes for NwDatePicker. */
export const datePickerSlots = {
  field: 'inline-flex min-w-0 flex-wrap items-center',
  segment: 'rounded-xs px-0.5 tabular-nums focus:bg-panel-active data-placeholder:text-fg-muted',
  calendarIcon: 'size-4',
  header: 'mb-2 flex items-center justify-between gap-1',
  directionIcon: 'size-4 rtl:rotate-180',
  heading: 'text-sm font-semibold',
  grid: 'w-full border-separate border-spacing-0.5',
  weekday: 'px-0.5 text-center text-xs font-medium text-fg-muted',
  anchor:
    'flex items-center justify-between gap-1 px-2 focus-within:outline-2 focus-within:outline-ring',
  day: 'grid size-8 place-items-center rounded-sm text-sm tabular-nums hover:bg-panel-hover data-selected:bg-primary data-selected:text-on-primary data-today:font-bold data-outside-view:text-fg-muted',
} as const
