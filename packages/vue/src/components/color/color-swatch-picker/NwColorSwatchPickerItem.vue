<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { Check } from '@lucide/vue'
import {
  ColorSwatchPickerItem,
  useForwardPropsEmits,
  type ColorSwatchPickerItemProps,
  type ListboxItemEmits,
} from 'reka-ui'
import { colorSwatchPicker } from '../../../theme/color-swatch-picker.js'
import { cn } from '../../../utils/index.js'
import { type ColorSwatchVariants } from '../../../theme/color-swatch.js'
import NwColorSwatch from '../color-swatch/NwColorSwatch.vue'

export interface NwColorSwatchPickerItemProps extends ColorSwatchPickerItemProps {
  class?: HTMLAttributes['class']
  label?: string
  shape?: ColorSwatchVariants['shape']
}
const props = defineProps<NwColorSwatchPickerItemProps>()
const emits = defineEmits<ListboxItemEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'label', 'shape'), emits)
const ui = colorSwatchPicker()
</script>
<template>
  <ColorSwatchPickerItem
    v-slot="{ selected }"
    v-bind="{ ...forwarded, ...(label ? { 'aria-label': label } : {}) }"
    :class="ui.item({ class: cn(props.class) })"
  >
    <slot :selected="selected">
      <NwColorSwatch :color="value" :label="label" :shape="shape" />
      <span v-if="selected" :class="ui.check()"><Check class="size-3" aria-hidden="true" /></span>
    </slot>
  </ColorSwatchPickerItem>
</template>
