import { DateFieldRoot, DateFieldInput } from 'reka-ui'
import { dateField } from '../../../theme/date-field.js'
import { styled } from '../styled.js'
export { DateFieldRoot as NwDateFieldRoot }
export const NwDateFieldInput = styled(DateFieldInput, dateField().input())
