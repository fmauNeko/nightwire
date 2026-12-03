<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { SelectGroup, useForwardProps, useForwardExpose, type SelectGroupProps } from 'reka-ui'
import { select } from '../../../theme/select.js'

export interface NwSelectGroupProps extends SelectGroupProps {
  readonly class?: HTMLAttributes['class']
}
const props = defineProps<NwSelectGroupProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <SelectGroup
    :ref="forwardRef"
    v-bind="forwarded"
    :class="select().group({ class: normalizeClass(props.class) })"
    ><slot
  /></SelectGroup>
</template>
