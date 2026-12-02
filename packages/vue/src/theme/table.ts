/** Slot classes for NwTable. */
export const tableSlots = {
  viewport: 'max-w-full overflow-x-auto rounded-md border border-line',
  table:
    'w-full border-collapse text-start text-sm tabular-nums [&_caption]:px-3 [&_caption]:py-2 [&_caption]:text-start [&_caption]:font-semibold [&_td]:px-3 [&_td]:py-2 [&_th]:px-3 [&_th]:py-2 [&_th]:text-start [&_thead]:border-y [&_thead]:border-line [&_thead]:bg-panel [&_tbody_tr+tr]:border-t [&_tbody_tr+tr]:border-line',
  striped: '[&_tbody_tr:nth-child(even)]:bg-canvas-subtle',
} as const
