<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  AutocompleteLabel,
  useForwardProps,
  useForwardExpose,
  type ComboboxLabelProps as AutocompleteLabelProps,
} from 'reka-ui'
import { autocomplete } from '../../../theme/autocomplete.js'

export interface NwAutocompleteLabelProps extends AutocompleteLabelProps {
  readonly class?: HTMLAttributes['class']
}
const props = defineProps<NwAutocompleteLabelProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AutocompleteLabel
    :ref="forwardRef"
    v-bind="forwarded"
    :class="autocomplete().label({ class: normalizeClass(props.class) })"
    ><slot
  /></AutocompleteLabel>
</template>
