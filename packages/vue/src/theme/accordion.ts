/** Slot classes for NwAccordion. */
export const accordionSlots = {
  root: 'divide-y divide-line border-y border-line',
  heading: 'font-semibold',
  icon: 'size-4 shrink-0 group-data-[state=open]:rotate-180 motion-safe:transition-transform',
  content: 'px-2 pt-1 pb-3 text-fg-muted',
  trigger:
    'group flex min-h-10 w-full items-center justify-between gap-2 rounded-sm px-2 text-start hover:bg-panel-hover',
} as const
