<script lang="ts">
import type { AvatarFallbackProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export interface NwAvatarFallbackProps extends AvatarFallbackProps {
  readonly class?: HTMLAttributes['class']
}
</script>

<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { AvatarFallback, useForwardProps } from 'reka-ui'
import { computed } from 'vue'
import { avatar } from '../../../theme/avatar.js'
import { cn } from '../../../utils/cn.js'

const props = defineProps<NwAvatarFallbackProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const classes = computed(() => cn(avatar().fallback(), props.class))
</script>

<template>
  <AvatarFallback v-bind="forwarded" :class="classes"><slot /></AvatarFallback>
</template>
