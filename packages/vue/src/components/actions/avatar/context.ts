import type { ComputedRef, InjectionKey } from 'vue'
import type { NwAvatarSize } from '../../../theme/avatar.js'

export const AVATAR_GROUP_SIZE: InjectionKey<ComputedRef<NwAvatarSize | undefined>> =
  Symbol('NwAvatarGroupSize')
