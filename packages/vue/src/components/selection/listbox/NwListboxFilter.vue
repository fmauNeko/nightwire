<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ListboxFilter,
  useForwardPropsEmits,
  useForwardExpose,
  type ListboxFilterProps,
  type ListboxFilterEmits,
} from 'reka-ui'
import { listboxFilter, type ListboxVariants } from '../../../theme/listbox.js'

export interface NwListboxFilterProps extends ListboxFilterProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: ListboxVariants['size']
  readonly invalid?: boolean
}
const props = defineProps<NwListboxFilterProps>()
const emits = defineEmits<ListboxFilterEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'size', 'invalid'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ListboxFilter
    :ref="forwardRef"
    v-bind="forwarded"
    :class="
      listboxFilter({
        size: props.size,
        invalid: props.invalid,
        class: normalizeClass(props.class),
      })
    "
    :aria-invalid="props.invalid || undefined"
    ><slot
  /></ListboxFilter>
</template>
