<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ColorSwatchPickerRoot,
  useForwardPropsEmits,
  type ColorSwatchPickerRootProps,
  type ColorSwatchPickerRootEmits,
} from 'reka-ui'
import { colorSwatchPicker } from '../../../theme/color-swatch-picker.js'
import { cn } from '../../../utils/index.js'

export interface NwColorSwatchPickerProps extends ColorSwatchPickerRootProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwColorSwatchPickerProps>()
const emits = defineEmits<ColorSwatchPickerRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
</script>
<template>
  <ColorSwatchPickerRoot
    v-slot="slotProps"
    v-bind="forwarded"
    :class="colorSwatchPicker().root({ class: cn(props.class) })"
    ><slot v-bind="slotProps"
  /></ColorSwatchPickerRoot>
</template>
