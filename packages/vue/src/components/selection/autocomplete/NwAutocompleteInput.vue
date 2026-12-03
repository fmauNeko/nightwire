<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  AutocompleteInput,
  useForwardPropsEmits,
  useForwardExpose,
  type AutocompleteInputProps,
  type AutocompleteInputEmits,
} from 'reka-ui'
import { autocompleteInput, type AutocompleteVariants } from '../../../theme/autocomplete.js'

export interface NwAutocompleteInputProps extends AutocompleteInputProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: AutocompleteVariants['size']
  readonly invalid?: boolean
}
const props = defineProps<NwAutocompleteInputProps>()
const emits = defineEmits<AutocompleteInputEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'size', 'invalid'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AutocompleteInput
    :ref="forwardRef"
    v-bind="forwarded"
    :class="
      autocompleteInput({
        size: props.size,
        invalid: props.invalid,
        class: normalizeClass(props.class),
      })
    "
    :aria-invalid="props.invalid || undefined"
    ><slot
  /></AutocompleteInput>
</template>
