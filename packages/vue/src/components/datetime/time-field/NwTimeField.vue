<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  TimeFieldRoot,
  useForwardPropsEmits,
  type TimeFieldRootProps,
  type TimeFieldRootEmits,
} from 'reka-ui'
import { timeField } from '../../../theme/time-field.js'
import type { DateFieldVariants } from '../../../theme/date-field.js'
import { NwTimeFieldInput } from './parts.js'
import { cn } from '../../../utils/index.js'
export interface NwTimeFieldProps extends TimeFieldRootProps {
  class?: HTMLAttributes['class']
  size?: DateFieldVariants['size']
  invalid?: boolean
}
const props = defineProps<NwTimeFieldProps>()
const emits = defineEmits<TimeFieldRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'size', 'invalid'), emits)
const ui = computed(() => timeField({ size: props.size, invalid: props.invalid }))
</script>
<template>
  <TimeFieldRoot
    v-slot="scope"
    v-bind="forwarded"
    :aria-invalid="props.invalid || undefined"
    :class="ui.root({ class: cn(props.class) })"
  >
    <slot v-bind="scope"
      ><NwTimeFieldInput v-for="(segment, i) in scope.segments" :key="i" :part="segment.part">{{
        segment.value
      }}</NwTimeFieldInput></slot
    >
  </TimeFieldRoot>
</template>
