import {
  RangeCalendarRoot,
  RangeCalendarHeader,
  RangeCalendarHeading,
  RangeCalendarPrev,
  RangeCalendarNext,
  RangeCalendarGrid,
  RangeCalendarGridHead,
  RangeCalendarGridBody,
  RangeCalendarGridRow,
  RangeCalendarHeadCell,
  RangeCalendarCellTrigger,
} from 'reka-ui'
import { rangeCalendar } from '../../../theme/range-calendar.js'
import { styled, type StyledPart } from '../styled.js'

const ui = rangeCalendar()
export { RangeCalendarRoot as NwRangeCalendarRoot }
export const NwRangeCalendarHeader: StyledPart<typeof RangeCalendarHeader> = styled(
  RangeCalendarHeader,
  ui.header(),
)
export const NwRangeCalendarHeading: StyledPart<typeof RangeCalendarHeading> = styled(
  RangeCalendarHeading,
  ui.heading(),
)
export const NwRangeCalendarPrev: StyledPart<typeof RangeCalendarPrev> = styled(
  RangeCalendarPrev,
  ui.nav(),
  { 'aria-label': 'Previous month' },
)
export const NwRangeCalendarNext: StyledPart<typeof RangeCalendarNext> = styled(
  RangeCalendarNext,
  ui.nav(),
  { 'aria-label': 'Next month' },
)
export const NwRangeCalendarGrid: StyledPart<typeof RangeCalendarGrid> = styled(
  RangeCalendarGrid,
  ui.grid(),
)
export const NwRangeCalendarGridHead: StyledPart<typeof RangeCalendarGridHead> = styled(
  RangeCalendarGridHead,
  ui.gridHead(),
)
export const NwRangeCalendarGridBody: StyledPart<typeof RangeCalendarGridBody> = styled(
  RangeCalendarGridBody,
  ui.gridBody(),
)
export const NwRangeCalendarGridRow: StyledPart<typeof RangeCalendarGridRow> = styled(
  RangeCalendarGridRow,
  ui.gridRow(),
)
export const NwRangeCalendarHeadCell: StyledPart<typeof RangeCalendarHeadCell> = styled(
  RangeCalendarHeadCell,
  ui.headCell(),
)
export { default as NwRangeCalendarCell } from './NwRangeCalendarCell.vue'
export const NwRangeCalendarCellTrigger: StyledPart<typeof RangeCalendarCellTrigger> = styled(
  RangeCalendarCellTrigger,
  ui.cellTrigger(),
)
