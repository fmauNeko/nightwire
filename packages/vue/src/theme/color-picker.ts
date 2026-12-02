/** Slot classes for NwColorPicker. */
export const colorPickerSlots = {
  root: 'grid gap-1',
  label: 'text-sm font-semibold',
  field: 'flex items-center gap-2',
  swatch:
    'size-8 shrink-0 rounded-sm border border-line-strong bg-(color:--reka-color-swatch-color)',
  presets: 'mt-1 flex flex-wrap gap-2',
  indicator: 'rounded-xs bg-canvas text-fg',
  icon: 'size-4',
  input: 'cursor-text caret-primary font-mono',
  preset:
    'relative grid size-8 place-items-center rounded-sm border border-line-strong bg-(color:--reka-color-swatch-picker-item-color)',
} as const
