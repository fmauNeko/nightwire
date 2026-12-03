import {
  DatePickerRoot,
  DatePickerAnchor,
  DatePickerArrow,
  DatePickerCalendar,
  DatePickerCellTrigger,
  DatePickerClose,
  DatePickerContent,
  DatePickerField,
  DatePickerGrid,
  DatePickerGridBody,
  DatePickerGridHead,
  DatePickerGridRow,
  DatePickerHeadCell,
  DatePickerHeader,
  DatePickerHeading,
  DatePickerInput,
  DatePickerNext,
  DatePickerPrev,
  DatePickerTrigger,
} from 'reka-ui'
import { calendar } from '../../../theme/calendar.js'
import { datePicker } from '../../../theme/date-picker.js'
import { styled, type StyledPart } from '../styled.js'
const cal = calendar()
const ui = datePicker()
export { DatePickerRoot as NwDatePickerRoot, DatePickerAnchor as NwDatePickerAnchor }
export const NwDatePickerArrow: StyledPart<typeof DatePickerArrow> = styled(
  DatePickerArrow,
  ui.arrow(),
)
export const NwDatePickerCalendar: StyledPart<typeof DatePickerCalendar> = styled(
  DatePickerCalendar,
  cal.root(),
)
export { default as NwDatePickerCell } from '../calendar/NwCalendarCell.vue'
export const NwDatePickerCellTrigger: StyledPart<typeof DatePickerCellTrigger> = styled(
  DatePickerCellTrigger,
  cal.cellTrigger(),
)
export const NwDatePickerClose: StyledPart<typeof DatePickerClose> = styled(
  DatePickerClose,
  cal.nav(),
  { 'aria-label': 'Close calendar' },
)
export const NwDatePickerContent: StyledPart<typeof DatePickerContent> = styled(
  DatePickerContent,
  ui.content(),
  { align: 'start', sideOffset: 8, 'aria-label': 'Choose date' },
)
export const NwDatePickerField: StyledPart<typeof DatePickerField> = styled(
  DatePickerField,
  ui.root(),
)
export const NwDatePickerGrid: StyledPart<typeof DatePickerGrid> = styled(
  DatePickerGrid,
  cal.grid(),
)
export const NwDatePickerGridBody: StyledPart<typeof DatePickerGridBody> = styled(
  DatePickerGridBody,
  cal.gridBody(),
)
export const NwDatePickerGridHead: StyledPart<typeof DatePickerGridHead> = styled(
  DatePickerGridHead,
  cal.gridHead(),
)
export const NwDatePickerGridRow: StyledPart<typeof DatePickerGridRow> = styled(
  DatePickerGridRow,
  cal.gridRow(),
)
export const NwDatePickerHeadCell: StyledPart<typeof DatePickerHeadCell> = styled(
  DatePickerHeadCell,
  cal.headCell(),
)
export const NwDatePickerHeader: StyledPart<typeof DatePickerHeader> = styled(
  DatePickerHeader,
  cal.header(),
)
export const NwDatePickerHeading: StyledPart<typeof DatePickerHeading> = styled(
  DatePickerHeading,
  cal.heading(),
)
export const NwDatePickerInput: StyledPart<typeof DatePickerInput> = styled(
  DatePickerInput,
  ui.input(),
)
export const NwDatePickerNext: StyledPart<typeof DatePickerNext> = styled(
  DatePickerNext,
  cal.nav(),
  { 'aria-label': 'Next month' },
)
export const NwDatePickerPrev: StyledPart<typeof DatePickerPrev> = styled(
  DatePickerPrev,
  cal.nav(),
  { 'aria-label': 'Previous month' },
)
export const NwDatePickerTrigger: StyledPart<typeof DatePickerTrigger> = styled(
  DatePickerTrigger,
  ui.trigger(),
  { 'aria-label': 'Open calendar' },
)
