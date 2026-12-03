import {
  YearRangePickerRoot,
  YearRangePickerHeader,
  YearRangePickerHeading,
  YearRangePickerPrev,
  YearRangePickerNext,
  YearRangePickerGrid,
  YearRangePickerGridBody,
  YearRangePickerGridRow,
  YearRangePickerCell,
  YearRangePickerCellTrigger,
} from 'reka-ui'
import { yearRangePicker } from '../../../theme/year-range-picker.js'
import { styled, type StyledPart } from '../styled.js'
const ui = yearRangePicker()
export { YearRangePickerRoot as NwYearRangePickerRoot }
export const NwYearRangePickerHeader: StyledPart<typeof YearRangePickerHeader> = styled(
  YearRangePickerHeader,
  ui.header(),
)
export const NwYearRangePickerHeading: StyledPart<typeof YearRangePickerHeading> = styled(
  YearRangePickerHeading,
  ui.heading(),
)
export const NwYearRangePickerPrev: StyledPart<typeof YearRangePickerPrev> = styled(
  YearRangePickerPrev,
  ui.nav(),
  { 'aria-label': 'Previous years' },
)
export const NwYearRangePickerNext: StyledPart<typeof YearRangePickerNext> = styled(
  YearRangePickerNext,
  ui.nav(),
  { 'aria-label': 'Next years' },
)
export const NwYearRangePickerGrid: StyledPart<typeof YearRangePickerGrid> = styled(
  YearRangePickerGrid,
  ui.grid(),
)
export const NwYearRangePickerGridBody: StyledPart<typeof YearRangePickerGridBody> = styled(
  YearRangePickerGridBody,
  ui.gridBody(),
)
export const NwYearRangePickerGridRow: StyledPart<typeof YearRangePickerGridRow> = styled(
  YearRangePickerGridRow,
  ui.gridRow(),
)
export const NwYearRangePickerCell: StyledPart<typeof YearRangePickerCell> = styled(
  YearRangePickerCell,
  ui.cell(),
)
export const NwYearRangePickerCellTrigger: StyledPart<typeof YearRangePickerCellTrigger> = styled(
  YearRangePickerCellTrigger,
  ui.cellTrigger(),
)
