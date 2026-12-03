import {
  YearPickerRoot,
  YearPickerHeader,
  YearPickerHeading,
  YearPickerPrev,
  YearPickerNext,
  YearPickerGrid,
  YearPickerGridBody,
  YearPickerGridRow,
  YearPickerCell,
  YearPickerCellTrigger,
} from 'reka-ui'
import { yearPicker } from '../../../theme/year-picker.js'
import { styled, type StyledPart } from '../styled.js'
const ui = yearPicker()
export { YearPickerRoot as NwYearPickerRoot }
export const NwYearPickerHeader: StyledPart<typeof YearPickerHeader> = styled(
  YearPickerHeader,
  ui.header(),
)
export const NwYearPickerHeading: StyledPart<typeof YearPickerHeading> = styled(
  YearPickerHeading,
  ui.heading(),
)
export const NwYearPickerPrev: StyledPart<typeof YearPickerPrev> = styled(
  YearPickerPrev,
  ui.nav(),
  { 'aria-label': 'Previous years' },
)
export const NwYearPickerNext: StyledPart<typeof YearPickerNext> = styled(
  YearPickerNext,
  ui.nav(),
  { 'aria-label': 'Next years' },
)
export const NwYearPickerGrid: StyledPart<typeof YearPickerGrid> = styled(YearPickerGrid, ui.grid())
export const NwYearPickerGridBody: StyledPart<typeof YearPickerGridBody> = styled(
  YearPickerGridBody,
  ui.gridBody(),
)
export const NwYearPickerGridRow: StyledPart<typeof YearPickerGridRow> = styled(
  YearPickerGridRow,
  ui.gridRow(),
)
export const NwYearPickerCell: StyledPart<typeof YearPickerCell> = styled(YearPickerCell, ui.cell())
export const NwYearPickerCellTrigger: StyledPart<typeof YearPickerCellTrigger> = styled(
  YearPickerCellTrigger,
  ui.cellTrigger(),
)
