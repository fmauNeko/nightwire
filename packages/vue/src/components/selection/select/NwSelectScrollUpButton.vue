<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  SelectScrollUpButton,
  useForwardProps,
  useForwardExpose,
  type SelectScrollUpButtonProps,
} from 'reka-ui'
import { ChevronUp } from '@lucide/vue'
import { select } from '../../../theme/select.js'

export interface NwSelectScrollUpButtonProps extends SelectScrollUpButtonProps {
  readonly class?: HTMLAttributes['class']
}
const props = defineProps<NwSelectScrollUpButtonProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <SelectScrollUpButton
    :ref="forwardRef"
    v-bind="forwarded"
    :class="select().scrollButton({ class: normalizeClass(props.class) })"
    ><slot><ChevronUp aria-hidden="true" /></slot
  ></SelectScrollUpButton>
</template>
