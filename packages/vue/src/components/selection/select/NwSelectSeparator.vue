<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  SelectSeparator,
  useForwardProps,
  useForwardExpose,
  type SelectSeparatorProps,
} from 'reka-ui'
import { select } from '../../../theme/select.js'

export interface NwSelectSeparatorProps extends SelectSeparatorProps {
  readonly class?: HTMLAttributes['class']
}
const props = defineProps<NwSelectSeparatorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <SelectSeparator
    :ref="forwardRef"
    v-bind="forwarded"
    :class="select().separator({ class: normalizeClass(props.class) })"
  />
</template>
