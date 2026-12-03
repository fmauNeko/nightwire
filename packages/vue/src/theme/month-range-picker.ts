import { tv } from '../utils/index.js'
import { rangeCalendar } from './range-calendar.js'
export const monthRangePicker = tv({ extend: rangeCalendar, slots: { cellTrigger: 'h-10 w-16' } })
