import type { ComputedRef, InjectionKey } from 'vue'
import type { NwToggleSize, NwToggleVariant } from '../../../theme/toggle.js'

export interface ToggleGroupStyle {
  readonly variant: ComputedRef<NwToggleVariant | undefined>
  readonly size: ComputedRef<NwToggleSize | undefined>
}

export const TOGGLE_GROUP_STYLE: InjectionKey<ToggleGroupStyle> = Symbol('NwToggleGroupStyle')
