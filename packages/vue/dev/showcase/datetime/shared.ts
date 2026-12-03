import { CalendarDate, type DateValue } from '@internationalized/date'

export const reference = new CalendarDate(2077, 11, 15)
export const sizes = ['sm', 'md', 'lg'] as const
export const unavailable = (date: DateValue) => date.day === 20 || date.day === 21
