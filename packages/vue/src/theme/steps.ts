/** Slot classes for NwSteps. */
export const stepsSlots = {
  root: 'flex flex-wrap gap-x-4 gap-y-2',
  item: 'flex items-center gap-2 text-sm aria-[current=step]:font-semibold',
  icon: 'size-4',
  completed: 'sr-only',
  number:
    'grid size-7 shrink-0 place-items-center rounded-full border border-line-strong tabular-nums',
  current: 'bg-primary text-on-primary',
} as const
