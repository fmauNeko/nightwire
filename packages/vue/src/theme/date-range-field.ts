import { tv } from '../utils/index.js'
import { dateField } from './date-field.js'

// Two dates side by side outgrow a 320px viewport under WCAG text spacing, so a range wraps.
export const rangeWrap = {
  slots: { root: 'flex-wrap' },
  variants: {
    size: {
      sm: { root: 'h-auto min-h-8 py-1' },
      md: { root: 'h-auto min-h-10 py-1' },
      lg: { root: 'h-auto min-h-12 py-1.5' },
    },
  },
} as const

export const dateRangeField = tv({ extend: dateField, ...rangeWrap })
