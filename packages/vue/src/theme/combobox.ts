/** Slot classes for NwCombobox. */
export const comboboxSlots = {
  anchor: 'relative',
  triggerIcon: 'size-4',
  viewport: 'max-h-64 overflow-auto',
  empty: 'px-2 py-1 text-sm text-fg-muted',
  check: 'size-4',
  input: 'cursor-text pe-10 caret-primary',
  trigger: 'absolute inset-y-0 end-1 my-auto grid size-8 place-items-center rounded-sm',
  panel: 'min-w-(--reka-combobox-trigger-width)',
} as const
