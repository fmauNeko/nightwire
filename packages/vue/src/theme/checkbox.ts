/** Slot classes for NwCheckbox. */
export const checkboxSlots = {
  wrapper: 'inline-flex min-h-8 items-center gap-2',
  icon: 'size-4',
  label: 'text-sm',
  control:
    'grid size-6 shrink-0 place-items-center rounded-sm border border-line-strong bg-canvas data-[state=checked]:bg-primary data-[state=checked]:text-on-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-on-primary hover:border-line-bright',
} as const
