import {
  CalendarRoot,
  CalendarHeader,
  CalendarHeading,
  CalendarPrev,
  CalendarNext,
  CalendarGrid,
  CalendarGridHead,
  CalendarGridBody,
  CalendarGridRow,
  CalendarHeadCell,
  CalendarCellTrigger,
} from 'reka-ui'
import { calendar } from '../../../theme/calendar.js'
import { styled, type StyledPart } from '../styled.js'

const ui = calendar()
export { CalendarRoot as NwCalendarRoot }
export const NwCalendarHeader: StyledPart<typeof CalendarHeader> = styled(
  CalendarHeader,
  ui.header(),
)
export const NwCalendarHeading: StyledPart<typeof CalendarHeading> = styled(
  CalendarHeading,
  ui.heading(),
)
export const NwCalendarPrev: StyledPart<typeof CalendarPrev> = styled(CalendarPrev, ui.nav(), {
  'aria-label': 'Previous month',
})
export const NwCalendarNext: StyledPart<typeof CalendarNext> = styled(CalendarNext, ui.nav(), {
  'aria-label': 'Next month',
})
export const NwCalendarGrid: StyledPart<typeof CalendarGrid> = styled(CalendarGrid, ui.grid())
export const NwCalendarGridHead: StyledPart<typeof CalendarGridHead> = styled(
  CalendarGridHead,
  ui.gridHead(),
)
export const NwCalendarGridBody: StyledPart<typeof CalendarGridBody> = styled(
  CalendarGridBody,
  ui.gridBody(),
)
export const NwCalendarGridRow: StyledPart<typeof CalendarGridRow> = styled(
  CalendarGridRow,
  ui.gridRow(),
)
export const NwCalendarHeadCell: StyledPart<typeof CalendarHeadCell> = styled(
  CalendarHeadCell,
  ui.headCell(),
)
export { default as NwCalendarCell } from './NwCalendarCell.vue'
export const NwCalendarCellTrigger: StyledPart<typeof CalendarCellTrigger> = styled(
  CalendarCellTrigger,
  ui.cellTrigger(),
)
