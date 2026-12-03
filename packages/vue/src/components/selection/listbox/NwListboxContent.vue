<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ListboxContent,
  useForwardProps,
  useForwardExpose,
  type ListboxContentProps,
} from 'reka-ui'
import { listbox } from '../../../theme/listbox.js'

export interface NwListboxContentProps extends ListboxContentProps {
  readonly class?: HTMLAttributes['class']
}
const props = defineProps<NwListboxContentProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ListboxContent
    :ref="forwardRef"
    v-bind="forwarded"
    :class="listbox().content({ class: normalizeClass(props.class) })"
    ><slot
  /></ListboxContent>
</template>
