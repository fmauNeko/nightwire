/** Slot classes for NwSwitch. */
export const switchSlots = {
  wrapper: 'inline-flex min-h-8 items-center gap-2',
  thumb:
    'size-4 rounded-full bg-fg data-[state=checked]:translate-x-5 data-[state=checked]:bg-on-primary rtl:data-[state=checked]:-translate-x-5 motion-safe:transition-transform',
  label: 'text-sm',
  control:
    'group inline-flex h-6 w-11 shrink-0 items-center rounded-full border border-line-strong bg-canvas px-0.5 data-[state=checked]:bg-primary hover:border-line-bright',
} as const
