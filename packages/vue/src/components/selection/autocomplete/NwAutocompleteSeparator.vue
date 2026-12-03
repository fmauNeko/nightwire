<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  AutocompleteSeparator,
  useForwardProps,
  useForwardExpose,
  type ComboboxSeparatorProps as AutocompleteSeparatorProps,
} from 'reka-ui'
import { autocomplete } from '../../../theme/autocomplete.js'

export interface NwAutocompleteSeparatorProps extends AutocompleteSeparatorProps {
  readonly class?: HTMLAttributes['class']
}
const props = defineProps<NwAutocompleteSeparatorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AutocompleteSeparator
    :ref="forwardRef"
    v-bind="forwarded"
    :class="autocomplete().separator({ class: normalizeClass(props.class) })"
  />
</template>
