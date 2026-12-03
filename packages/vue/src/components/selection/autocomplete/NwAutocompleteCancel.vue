<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  AutocompleteCancel,
  useForwardProps,
  useForwardExpose,
  type ComboboxCancelProps as AutocompleteCancelProps,
} from 'reka-ui'
import { X } from '@lucide/vue'
import { autocomplete } from '../../../theme/autocomplete.js'

export interface NwAutocompleteCancelProps extends AutocompleteCancelProps {
  readonly class?: HTMLAttributes['class']
  readonly label?: string
}
const props = withDefaults(defineProps<NwAutocompleteCancelProps>(), { label: 'Clear selection' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AutocompleteCancel
    :ref="forwardRef"
    v-bind="forwarded"
    :aria-label="props.label"
    :class="autocomplete().cancel({ class: normalizeClass(props.class) })"
    ><slot><X aria-hidden="true" /></slot
  ></AutocompleteCancel>
</template>
