import { tv } from '../utils/index.js'
import { calendar } from './calendar.js'
export const monthPicker = tv({ extend: calendar, slots: { cellTrigger: 'h-10 w-16' } })
