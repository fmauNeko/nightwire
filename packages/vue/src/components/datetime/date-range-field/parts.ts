import { DateRangeFieldRoot, DateRangeFieldInput } from 'reka-ui'
import { dateRangeField } from '../../../theme/date-range-field.js'
import { styled } from '../styled.js'
export { DateRangeFieldRoot as NwDateRangeFieldRoot }
export const NwDateRangeFieldInput = styled(DateRangeFieldInput, dateRangeField().input())
