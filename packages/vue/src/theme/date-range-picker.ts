import { tv } from '../utils/index.js'
import { datePicker } from './date-picker.js'
import { rangeWrap } from './date-range-field.js'
export const dateRangePicker = tv({ extend: datePicker, ...rangeWrap })
