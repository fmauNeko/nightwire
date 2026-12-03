import {
  MonthPickerRoot,
  MonthPickerHeader,
  MonthPickerHeading,
  MonthPickerPrev,
  MonthPickerNext,
  MonthPickerGrid,
  MonthPickerGridBody,
  MonthPickerGridRow,
  MonthPickerCell,
  MonthPickerCellTrigger,
  injectMonthPickerRootContext,
} from 'reka-ui'
import { shortMonthCellTrigger } from '../month-cell-trigger.js'
import { monthPicker } from '../../../theme/month-picker.js'
import { styled, type StyledPart } from '../styled.js'
const ui = monthPicker()
export { MonthPickerRoot as NwMonthPickerRoot }
export const NwMonthPickerHeader: StyledPart<typeof MonthPickerHeader> = styled(
  MonthPickerHeader,
  ui.header(),
)
export const NwMonthPickerHeading: StyledPart<typeof MonthPickerHeading> = styled(
  MonthPickerHeading,
  ui.heading(),
)
export const NwMonthPickerPrev: StyledPart<typeof MonthPickerPrev> = styled(
  MonthPickerPrev,
  ui.nav(),
  { 'aria-label': 'Previous year' },
)
export const NwMonthPickerNext: StyledPart<typeof MonthPickerNext> = styled(
  MonthPickerNext,
  ui.nav(),
  { 'aria-label': 'Next year' },
)
export const NwMonthPickerGrid: StyledPart<typeof MonthPickerGrid> = styled(
  MonthPickerGrid,
  ui.grid(),
)
export const NwMonthPickerGridBody: StyledPart<typeof MonthPickerGridBody> = styled(
  MonthPickerGridBody,
  ui.gridBody(),
)
export const NwMonthPickerGridRow: StyledPart<typeof MonthPickerGridRow> = styled(
  MonthPickerGridRow,
  ui.gridRow(),
)
export const NwMonthPickerCell: StyledPart<typeof MonthPickerCell> = styled(
  MonthPickerCell,
  ui.cell(),
)
export const NwMonthPickerCellTrigger: StyledPart<typeof MonthPickerCellTrigger> =
  shortMonthCellTrigger(
    styled(MonthPickerCellTrigger, ui.cellTrigger()),
    () => injectMonthPickerRootContext().formatter,
  )
