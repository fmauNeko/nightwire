/** Slot classes for NwProgress. */
export const progressSlots = {
  track: 'h-3 overflow-hidden rounded-full border border-line-strong bg-canvas-sunken',
  indicator:
    'h-full w-(--_progress) rounded-full bg-primary data-[state=indeterminate]:w-1/3 motion-safe:data-[state=indeterminate]:animate-pulse',
} as const
