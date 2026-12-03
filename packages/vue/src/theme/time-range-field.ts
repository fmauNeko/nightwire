import { tv } from '../utils/index.js'
import { dateField } from './date-field.js'
import { rangeWrap } from './date-range-field.js'
export const timeRangeField = tv({ extend: dateField, ...rangeWrap })
