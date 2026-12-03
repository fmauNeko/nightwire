<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ComboboxSeparator,
  useForwardProps,
  useForwardExpose,
  type ComboboxSeparatorProps,
} from 'reka-ui'
import { combobox } from '../../../theme/combobox.js'

export interface NwComboboxSeparatorProps extends ComboboxSeparatorProps {
  readonly class?: HTMLAttributes['class']
}
const props = defineProps<NwComboboxSeparatorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ComboboxSeparator
    :ref="forwardRef"
    v-bind="forwarded"
    :class="combobox().separator({ class: normalizeClass(props.class) })"
  />
</template>
