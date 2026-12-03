<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { SelectValue, useForwardProps, useForwardExpose, type SelectValueProps } from 'reka-ui'
import { select } from '../../../theme/select.js'

export interface NwSelectValueProps extends SelectValueProps {
  readonly class?: HTMLAttributes['class']
}
const props = defineProps<NwSelectValueProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <SelectValue
    :ref="forwardRef"
    v-bind="forwarded"
    :class="select().value({ class: normalizeClass(props.class) })"
    ><slot
  /></SelectValue>
</template>
