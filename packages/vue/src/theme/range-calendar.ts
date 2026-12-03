import { tv } from '../utils/index.js'
import { calendar } from './calendar.js'

export const rangeCalendar = tv({
  extend: calendar,
  slots: {
    cellTrigger:
      'data-selected:rounded-none data-selected:bg-primary-soft data-selected:text-fg data-selected:shadow-none data-highlighted:bg-primary-soft data-selection-start:rounded-ss-sm data-selection-start:bg-primary data-selection-start:text-on-primary data-selection-start:glow-sm data-selection-end:rounded-ee-sm data-selection-end:bg-primary data-selection-end:text-on-primary data-selection-end:glow-sm',
  },
})
