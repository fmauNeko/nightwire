<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ComboboxGroup, useForwardProps, useForwardExpose, type ComboboxGroupProps } from 'reka-ui'
import { combobox } from '../../../theme/combobox.js'

export interface NwComboboxGroupProps extends ComboboxGroupProps {
  readonly class?: HTMLAttributes['class']
}
const props = defineProps<NwComboboxGroupProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ComboboxGroup
    :ref="forwardRef"
    v-bind="forwarded"
    :class="combobox().group({ class: normalizeClass(props.class) })"
    ><slot
  /></ComboboxGroup>
</template>
