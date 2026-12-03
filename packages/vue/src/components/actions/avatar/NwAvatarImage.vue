<script lang="ts">
import type { AvatarImageProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export interface NwAvatarImageProps extends AvatarImageProps {
  readonly class?: HTMLAttributes['class']
  readonly alt?: string
}
</script>

<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { AvatarImage, useForwardProps } from 'reka-ui'
import { computed } from 'vue'
import { avatar } from '../../../theme/avatar.js'
import { cn } from '../../../utils/cn.js'

const props = withDefaults(defineProps<NwAvatarImageProps>(), { alt: '' })
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const classes = computed(() => cn(avatar().image(), props.class))
</script>

<template>
  <AvatarImage v-bind="forwarded" :class="classes" />
</template>
