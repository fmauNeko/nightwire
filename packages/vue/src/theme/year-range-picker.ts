import { tv } from '../utils/index.js'
import { rangeCalendar } from './range-calendar.js'
export const yearRangePicker = tv({ extend: rangeCalendar, slots: { cellTrigger: 'h-10 w-16' } })
