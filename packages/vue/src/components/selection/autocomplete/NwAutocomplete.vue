<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  AutocompleteRoot,
  useForwardPropsEmits,
  useForwardExpose,
  type AutocompleteRootProps,
  type AutocompleteRootEmits,
} from 'reka-ui'
import { autocomplete } from '../../../theme/autocomplete.js'

export interface NwAutocompleteProps extends AutocompleteRootProps {
  readonly class?: HTMLAttributes['class']
}
const props = defineProps<NwAutocompleteProps>()
const emits = defineEmits<AutocompleteRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AutocompleteRoot
    :ref="forwardRef"
    v-slot="state"
    v-bind="forwarded"
    :class="autocomplete().root({ class: normalizeClass(props.class) })"
    ><slot v-bind="state"
  /></AutocompleteRoot>
</template>
