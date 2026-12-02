<script setup lang="ts">
import { avatar, avatarSlots } from '../../../theme/avatar.js'
import { AvatarRoot, AvatarImage, AvatarFallback } from 'reka-ui'
import type { NwSize } from '../../../types.js'
defineProps<{
  readonly name: string
  readonly src?: string
  readonly fallback?: string
  readonly size?: NwSize
  readonly decorative?: boolean
}>()
</script>
<template>
  <AvatarRoot
    :role="decorative ? undefined : 'img'"
    :aria-label="decorative ? undefined : name"
    :aria-hidden="decorative || undefined"
    :class="avatar({ size })"
  >
    <AvatarImage v-if="src" :src="src" alt="" :class="avatarSlots.image" />
    <AvatarFallback aria-hidden="true" :class="avatarSlots.fallback">{{
      fallback ?? name.trim().slice(0, 1).toLocaleUpperCase()
    }}</AvatarFallback>
  </AvatarRoot>
</template>
