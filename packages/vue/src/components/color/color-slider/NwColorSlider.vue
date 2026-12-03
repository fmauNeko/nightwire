<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ColorSliderRoot,
  ColorSliderThumb,
  useForwardPropsEmits,
  type ColorSliderRootProps,
  type ColorSliderRootEmits,
} from 'reka-ui'
import { colorSlider } from '../../../theme/color-slider.js'
import { cn } from '../../../utils/index.js'
import NwColorSliderTrack from './NwColorSliderTrack.vue'

export interface NwColorSliderProps extends ColorSliderRootProps {
  class?: HTMLAttributes['class']
  label?: string
}
const props = defineProps<NwColorSliderProps>()
const emits = defineEmits<ColorSliderRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'label'), emits)
const ui = colorSlider()
</script>
<template>
  <ColorSliderRoot v-bind="forwarded" :class="ui.root({ class: cn(props.class) })">
    <NwColorSliderTrack :dir="dir" />
    <ColorSliderThumb v-bind="label ? { 'aria-label': label } : {}" :class="ui.thumb()" />
  </ColorSliderRoot>
</template>
