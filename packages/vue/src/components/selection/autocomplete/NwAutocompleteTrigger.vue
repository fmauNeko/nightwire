<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  AutocompleteTrigger,
  useForwardProps,
  useForwardExpose,
  type ComboboxTriggerProps as AutocompleteTriggerProps,
} from 'reka-ui'
import { ChevronDown } from '@lucide/vue'
import { autocomplete } from '../../../theme/autocomplete.js'

export interface NwAutocompleteTriggerProps extends AutocompleteTriggerProps {
  readonly class?: HTMLAttributes['class']
  readonly label?: string
}
const props = withDefaults(defineProps<NwAutocompleteTriggerProps>(), { label: 'Show options' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AutocompleteTrigger
    :ref="forwardRef"
    v-bind="forwarded"
    :aria-label="props.label"
    :class="autocomplete().trigger({ class: normalizeClass(props.class) })"
    ><slot><ChevronDown aria-hidden="true" /></slot
  ></AutocompleteTrigger>
</template>
