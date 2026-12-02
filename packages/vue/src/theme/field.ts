/** Slot classes for NwField. */
export const fieldSlots = {
  root: 'grid min-w-0 gap-1',
  label: 'text-sm font-semibold',
  hint: 'text-sm text-fg-muted',
  error:
    'text-sm text-[color:color-mix(in_oklab,var(--nw-danger)_var(--nw-soft-ink),var(--nw-fg))]',
} as const
