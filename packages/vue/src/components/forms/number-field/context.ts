import type { InjectionKey, Ref } from 'vue'
import type { NumberFieldVariants } from '../../../theme/number-field.js'

/** Size of an NwNumberField, inherited by an NwNumberFieldInput placed in its slot. */
export const numberFieldSizeKey: InjectionKey<Readonly<Ref<NumberFieldVariants['size']>>> =
  Symbol('nw-number-field-size')
