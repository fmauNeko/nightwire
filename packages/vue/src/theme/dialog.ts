/** Slot classes for NwDialog. */
export const dialogSlots = {
  content:
    'fixed start-1/2 top-1/2 z-(--nw-z-modal) grid max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 overflow-auto rounded-lg border border-line-strong bg-panel p-4 text-fg shadow-lg sm:p-6 rtl:translate-x-1/2',
  header: 'grid gap-1',
  title: 'font-display text-xl font-semibold',
  description: 'text-sm text-fg-muted',
  footer: 'flex flex-wrap justify-end gap-2',
} as const
