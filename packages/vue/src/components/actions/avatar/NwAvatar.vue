<script lang="ts">
import type { AvatarRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { NwAvatarSize } from '../../../theme/avatar.js'

export type NwAvatarStatus = 'online' | 'away' | 'busy' | 'offline'

export interface NwAvatarProps extends AvatarRootProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: NwAvatarSize
  /** Cut-corner square instead of a circle. */
  readonly square?: boolean
  readonly status?: NwAvatarStatus
  /** Who the avatar shows: names it for assistive tech and seeds the default initials. */
  readonly name?: string
  /** Image of the default composition. */
  readonly src?: string
  /** Initials of the default composition; the first letter of `name` when omitted. */
  readonly fallback?: string
  /** Hides the avatar from assistive tech when a visible name sits next to it. */
  readonly decorative?: boolean
}
</script>

<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { AvatarRoot, useForwardProps } from 'reka-ui'
import { computed, inject } from 'vue'
import { avatar } from '../../../theme/avatar.js'
import { cn } from '../../../utils/cn.js'
import { AVATAR_GROUP_SIZE } from './context.js'
import NwAvatarFallback from './NwAvatarFallback.vue'
import NwAvatarImage from './NwAvatarImage.vue'

const props = defineProps<NwAvatarProps>()
const forwarded = useForwardProps(
  reactiveOmit(props, 'class', 'size', 'square', 'status', 'name', 'src', 'fallback', 'decorative'),
)
const groupSize = inject(AVATAR_GROUP_SIZE, null)
const ui = computed(() =>
  avatar({ size: props.size ?? groupSize?.value, square: props.square, tone: props.status }),
)
const statusText: Record<NwAvatarStatus, string> = {
  online: 'Online',
  away: 'Away',
  busy: 'Busy',
  offline: 'Offline',
}
const label = computed(() => {
  if (!props.name || props.decorative) return undefined
  return props.status ? `${props.name}, ${statusText[props.status]}` : props.name
})
const initials = computed(
  () => props.fallback ?? props.name?.trim().slice(0, 1).toLocaleUpperCase(),
)
</script>

<template>
  <AvatarRoot
    v-bind="forwarded"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="decorative || undefined"
    :class="cn(ui.base(), props.class)"
    data-slot="avatar"
  >
    <slot>
      <NwAvatarImage v-if="src" :src="src" />
      <NwAvatarFallback v-if="initials">{{ initials }}</NwAvatarFallback>
    </slot>
    <template v-if="status">
      <span :class="ui.status()" :data-status="status" aria-hidden="true" />
      <span v-if="!label" class="sr-only">{{ statusText[status] }}</span>
    </template>
  </AvatarRoot>
</template>
