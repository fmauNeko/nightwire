/** Slot classes for NwToast. */
export const toastSlots = {
  body: 'grid min-w-0 gap-1',
  title: 'font-semibold',
  description: 'text-fg',
  closeIcon: 'size-4',
  root: 'pointer-events-auto flex items-start justify-between gap-3 data-[swipe=move]:translate-x-(--reka-toast-swipe-move-x)',
  close: 'grid size-6 shrink-0 place-items-center rounded-sm hover:bg-panel-hover hover:text-fg',
} as const
