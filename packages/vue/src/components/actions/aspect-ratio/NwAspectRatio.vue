<script lang="ts">
import type { AspectRatioProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export interface NwAspectRatioProps extends AspectRatioProps {
  readonly class?: HTMLAttributes['class']
  /** Cut corners on the media frame. */
  readonly cut?: boolean
}
</script>

<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { AspectRatio, useForwardProps } from 'reka-ui'
import { computed } from 'vue'
import { aspectRatio } from '../../../theme/aspect-ratio.js'
import { cn } from '../../../utils/cn.js'

const props = defineProps<NwAspectRatioProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'cut'))
const classes = computed(() => cn(aspectRatio({ cut: props.cut }), props.class))
</script>

<template>
  <AspectRatio v-bind="forwarded" :class="classes"><slot /></AspectRatio>
</template>
