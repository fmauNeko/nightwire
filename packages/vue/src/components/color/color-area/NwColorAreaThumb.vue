<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ColorAreaThumb, useForwardProps, type ColorAreaThumbProps } from 'reka-ui'
import { colorArea } from '../../../theme/color-area.js'
import { cn } from '../../../utils/index.js'

export interface NwColorAreaThumbProps extends ColorAreaThumbProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwColorAreaThumbProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <ColorAreaThumb v-bind="forwarded" :class="colorArea().thumb({ class: cn(props.class) })"
    ><slot
  /></ColorAreaThumb>
</template>
