import { TimeFieldRoot, TimeFieldInput } from 'reka-ui'
import { timeField } from '../../../theme/time-field.js'
import { styled } from '../styled.js'
export { TimeFieldRoot as NwTimeFieldRoot }
export const NwTimeFieldInput = styled(TimeFieldInput, timeField().input())
