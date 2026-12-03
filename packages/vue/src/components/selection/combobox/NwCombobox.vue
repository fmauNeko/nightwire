<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ComboboxRoot,
  useForwardPropsEmits,
  useForwardExpose,
  type ComboboxRootProps,
  type ComboboxRootEmits,
} from 'reka-ui'
import { combobox } from '../../../theme/combobox.js'

export interface NwComboboxProps extends ComboboxRootProps {
  readonly class?: HTMLAttributes['class']
}
const props = defineProps<NwComboboxProps>()
const emits = defineEmits<ComboboxRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ComboboxRoot
    :ref="forwardRef"
    v-slot="state"
    v-bind="forwarded"
    :class="combobox().root({ class: normalizeClass(props.class) })"
    ><slot v-bind="state"
  /></ComboboxRoot>
</template>
