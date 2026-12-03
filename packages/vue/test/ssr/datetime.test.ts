import { CalendarDate, Time } from '@internationalized/date'
import { expect, test } from 'vitest'
import { h } from 'vue'
import {
  NwCalendar,
  NwRangeCalendar,
  NwDateField,
  NwDateRangeField,
  NwTimeField,
  NwTimeRangeField,
  NwDatePicker,
  NwDateRangePicker,
  NwMonthPicker,
  NwMonthRangePicker,
  NwYearPicker,
  NwYearRangePicker,
} from '../../src/components/datetime/index.js'
import { renderFamily } from './helpers.js'

const date = new CalendarDate(2077, 11, 15)

test.for([
  {
    name: 'NwCalendar',
    node: h(NwCalendar, { calendarLabel: 'Maintenance window', defaultValue: date }),
    marker: 'aria-label="Maintenance window',
  },
  {
    name: 'NwRangeCalendar',
    node: h(NwRangeCalendar, {
      calendarLabel: 'Event window',
      defaultValue: { start: date, end: date.add({ days: 4 }) },
    }),
    marker: 'aria-label="Event window',
  },
  {
    name: 'NwDateField',
    node: h(NwDateField, { defaultValue: date, 'aria-label': 'Birth date' }),
    marker: 'aria-label="Birth date"',
  },
  {
    name: 'NwDateRangeField',
    node: h(NwDateRangeField, {
      defaultValue: { start: date, end: date.add({ days: 4 }) },
      'aria-label': 'Event dates',
    }),
    marker: 'aria-label="Event dates"',
  },
  {
    name: 'NwTimeField',
    node: h(NwTimeField, { defaultValue: new Time(18, 30), 'aria-label': 'Start time' }),
    marker: 'aria-label="Start time"',
  },
  {
    name: 'NwTimeRangeField',
    node: h(NwTimeRangeField, {
      defaultValue: { start: new Time(20), end: new Time(23) },
      'aria-label': 'Curfew',
    }),
    marker: 'aria-label="Curfew"',
  },
  {
    name: 'NwDatePicker',
    node: h(NwDatePicker, { label: 'Maintenance date', defaultValue: date }),
    marker: 'aria-label="Maintenance date"',
  },
  {
    name: 'NwDateRangePicker',
    node: h(NwDateRangePicker, {
      label: 'Event window',
      defaultValue: { start: date, end: date.add({ days: 4 }) },
    }),
    marker: 'aria-label="Event window"',
  },
  {
    name: 'NwMonthPicker',
    node: h(NwMonthPicker, { calendarLabel: 'Patrol month', defaultValue: date }),
    marker: 'aria-label="Patrol month',
  },
  {
    name: 'NwMonthRangePicker',
    node: h(NwMonthRangePicker, {
      calendarLabel: 'Contract months',
      defaultValue: { start: date.set({ month: 3 }), end: date.set({ month: 7 }) },
    }),
    marker: 'aria-label="Contract months',
  },
  {
    name: 'NwYearPicker',
    node: h(NwYearPicker, { calendarLabel: 'Archive year', defaultValue: date }),
    marker: 'aria-label="Archive year',
  },
  {
    name: 'NwYearRangePicker',
    node: h(NwYearRangePicker, {
      calendarLabel: 'Service years',
      defaultValue: { start: date.set({ year: 2073 }), end: date.set({ year: 2077 }) },
    }),
    marker: 'aria-label="Service years',
  },
] as const)('renders $name on the server', async ({ node, marker }) => {
  const html = await renderFamily(() => node)

  expect(html).toContain(marker)
})

test('the pickers render their trigger and segments on the server', async () => {
  const html = await renderFamily(() =>
    h(NwDatePicker, { label: 'Maintenance date', defaultValue: date }),
  )

  expect(html).toContain('aria-label="Open calendar"')
  expect(html).toContain('role="group"')
})
