import {
  DateRangePickerRoot,
  DateRangePickerAnchor,
  DateRangePickerArrow,
  DateRangePickerCalendar,
  DateRangePickerCellTrigger,
  DateRangePickerClose,
  DateRangePickerContent,
  DateRangePickerField,
  DateRangePickerGrid,
  DateRangePickerGridBody,
  DateRangePickerGridHead,
  DateRangePickerGridRow,
  DateRangePickerHeadCell,
  DateRangePickerHeader,
  DateRangePickerHeading,
  DateRangePickerInput,
  DateRangePickerNext,
  DateRangePickerPrev,
  DateRangePickerTrigger,
} from 'reka-ui'
import { rangeCalendar } from '../../../theme/range-calendar.js'
import { dateRangePicker } from '../../../theme/date-range-picker.js'
import { styled, type StyledPart } from '../styled.js'
const cal = rangeCalendar()
const ui = dateRangePicker()
export {
  DateRangePickerRoot as NwDateRangePickerRoot,
  DateRangePickerAnchor as NwDateRangePickerAnchor,
}
export const NwDateRangePickerArrow: StyledPart<typeof DateRangePickerArrow> = styled(
  DateRangePickerArrow,
  ui.arrow(),
)
export const NwDateRangePickerCalendar: StyledPart<typeof DateRangePickerCalendar> = styled(
  DateRangePickerCalendar,
  cal.root(),
)
export { default as NwDateRangePickerCell } from '../range-calendar/NwRangeCalendarCell.vue'
export const NwDateRangePickerCellTrigger: StyledPart<typeof DateRangePickerCellTrigger> = styled(
  DateRangePickerCellTrigger,
  cal.cellTrigger(),
)
export const NwDateRangePickerClose: StyledPart<typeof DateRangePickerClose> = styled(
  DateRangePickerClose,
  cal.nav(),
  { 'aria-label': 'Close calendar' },
)
export const NwDateRangePickerContent: StyledPart<typeof DateRangePickerContent> = styled(
  DateRangePickerContent,
  ui.content(),
  { align: 'start', sideOffset: 8, 'aria-label': 'Choose dates' },
)
export const NwDateRangePickerField: StyledPart<typeof DateRangePickerField> = styled(
  DateRangePickerField,
  ui.root(),
)
export const NwDateRangePickerGrid: StyledPart<typeof DateRangePickerGrid> = styled(
  DateRangePickerGrid,
  cal.grid(),
)
export const NwDateRangePickerGridBody: StyledPart<typeof DateRangePickerGridBody> = styled(
  DateRangePickerGridBody,
  cal.gridBody(),
)
export const NwDateRangePickerGridHead: StyledPart<typeof DateRangePickerGridHead> = styled(
  DateRangePickerGridHead,
  cal.gridHead(),
)
export const NwDateRangePickerGridRow: StyledPart<typeof DateRangePickerGridRow> = styled(
  DateRangePickerGridRow,
  cal.gridRow(),
)
export const NwDateRangePickerHeadCell: StyledPart<typeof DateRangePickerHeadCell> = styled(
  DateRangePickerHeadCell,
  cal.headCell(),
)
export const NwDateRangePickerHeader: StyledPart<typeof DateRangePickerHeader> = styled(
  DateRangePickerHeader,
  cal.header(),
)
export const NwDateRangePickerHeading: StyledPart<typeof DateRangePickerHeading> = styled(
  DateRangePickerHeading,
  cal.heading(),
)
export const NwDateRangePickerInput: StyledPart<typeof DateRangePickerInput> = styled(
  DateRangePickerInput,
  ui.input(),
)
export const NwDateRangePickerNext: StyledPart<typeof DateRangePickerNext> = styled(
  DateRangePickerNext,
  cal.nav(),
  { 'aria-label': 'Next month' },
)
export const NwDateRangePickerPrev: StyledPart<typeof DateRangePickerPrev> = styled(
  DateRangePickerPrev,
  cal.nav(),
  { 'aria-label': 'Previous month' },
)
export const NwDateRangePickerTrigger: StyledPart<typeof DateRangePickerTrigger> = styled(
  DateRangePickerTrigger,
  ui.trigger(),
  { 'aria-label': 'Open calendar' },
)
