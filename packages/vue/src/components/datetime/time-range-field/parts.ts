import { TimeRangeFieldRoot, TimeRangeFieldInput } from 'reka-ui'
import { timeRangeField } from '../../../theme/time-range-field.js'
import { styled } from '../styled.js'
export { TimeRangeFieldRoot as NwTimeRangeFieldRoot }
export const NwTimeRangeFieldInput = styled(TimeRangeFieldInput, timeRangeField().input())
