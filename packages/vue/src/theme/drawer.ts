import { tv } from '../utils/tv.js'

/** Variant classes for Drawer rendering. */
export const drawer = tv({
  base: 'pointer-events-auto absolute grid content-start gap-4 overflow-auto border border-line-strong bg-panel p-4 text-fg shadow-lg sm:p-6',
  variants: {
    side: {
      left: 'inset-y-0 left-0 w-full max-w-sm rounded-e-lg',
      right: 'inset-y-0 right-0 w-full max-w-sm rounded-s-lg',
      bottom: 'inset-x-0 bottom-0 max-h-[85dvh] rounded-t-lg',
    },
  },
})

/** Slot classes for NwDrawer. */
export const drawerSlots = {
  viewport: 'pointer-events-none fixed inset-0 z-(--nw-z-modal)',
  header: 'grid gap-1',
  title: 'font-display text-xl font-semibold',
  description: 'text-sm text-fg-muted',
  close: 'justify-self-end',
} as const
