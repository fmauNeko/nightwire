import {
  MonthRangePickerRoot,
  MonthRangePickerHeader,
  MonthRangePickerHeading,
  MonthRangePickerPrev,
  MonthRangePickerNext,
  MonthRangePickerGrid,
  MonthRangePickerGridBody,
  MonthRangePickerGridRow,
  MonthRangePickerCell,
  MonthRangePickerCellTrigger,
  injectMonthRangePickerRootContext,
} from 'reka-ui'
import { shortMonthCellTrigger } from '../month-cell-trigger.js'
import { monthRangePicker } from '../../../theme/month-range-picker.js'
import { styled, type StyledPart } from '../styled.js'
const ui = monthRangePicker()
export { MonthRangePickerRoot as NwMonthRangePickerRoot }
export const NwMonthRangePickerHeader: StyledPart<typeof MonthRangePickerHeader> = styled(
  MonthRangePickerHeader,
  ui.header(),
)
export const NwMonthRangePickerHeading: StyledPart<typeof MonthRangePickerHeading> = styled(
  MonthRangePickerHeading,
  ui.heading(),
)
export const NwMonthRangePickerPrev: StyledPart<typeof MonthRangePickerPrev> = styled(
  MonthRangePickerPrev,
  ui.nav(),
  { 'aria-label': 'Previous year' },
)
export const NwMonthRangePickerNext: StyledPart<typeof MonthRangePickerNext> = styled(
  MonthRangePickerNext,
  ui.nav(),
  { 'aria-label': 'Next year' },
)
export const NwMonthRangePickerGrid: StyledPart<typeof MonthRangePickerGrid> = styled(
  MonthRangePickerGrid,
  ui.grid(),
)
export const NwMonthRangePickerGridBody: StyledPart<typeof MonthRangePickerGridBody> = styled(
  MonthRangePickerGridBody,
  ui.gridBody(),
)
export const NwMonthRangePickerGridRow: StyledPart<typeof MonthRangePickerGridRow> = styled(
  MonthRangePickerGridRow,
  ui.gridRow(),
)
export const NwMonthRangePickerCell: StyledPart<typeof MonthRangePickerCell> = styled(
  MonthRangePickerCell,
  ui.cell(),
)
export const NwMonthRangePickerCellTrigger: StyledPart<typeof MonthRangePickerCellTrigger> =
  shortMonthCellTrigger(
    styled(MonthRangePickerCellTrigger, ui.cellTrigger()),
    () => injectMonthRangePickerRootContext().formatter,
  )
