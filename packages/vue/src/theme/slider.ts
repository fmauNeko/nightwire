/** Slot classes for NwSlider. */
export const sliderSlots = {
  root: 'relative flex h-8 w-full touch-none items-center select-none data-disabled:opacity-55',
  track: 'relative h-2 grow rounded-full border border-line-strong bg-canvas-sunken',
  range: 'absolute h-full rounded-full bg-primary',
  thumb: 'block size-6 rounded-full border border-line-strong bg-fg',
} as const
