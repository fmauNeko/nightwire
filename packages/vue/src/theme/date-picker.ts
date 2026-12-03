import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/index.js'
import { focus } from './shared.js'
import { dateField } from './date-field.js'

/**
 * Picker recipe shared by NwDatePicker and NwDateRangePicker: the segmented field with a
 * calendar trigger, and the portalled panel that carries the cut-corner surface.
 */
export const datePicker = tv({
  extend: dateField,
  slots: {
    trigger: `ms-2 -me-1.5 inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-sm text-fg-muted hover:bg-panel-hover active:bg-panel-active disabled:pointer-events-none disabled:text-fg-disabled ${focus} focus-visible:glow-sm`,
    content: `z-(--nw-z-popover) w-max max-w-[calc(100dvw-2rem)] overflow-auto cut [--nw-cut:12px] [--nw-fill:var(--nw-panel)] [--nw-edge:var(--nw-line-strong)] p-4 text-fg data-[state=open]:animate-zoom-in data-[state=closed]:animate-zoom-out motion-reduce:animate-none motion-reduce:transition-none ${focus}`,
    arrow: 'fill-panel stroke-line-strong',
  },
})
export type DatePickerVariants = VariantProps<typeof datePicker>
