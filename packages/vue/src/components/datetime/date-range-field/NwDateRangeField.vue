<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  DateRangeFieldRoot,
  useForwardPropsEmits,
  type DateRangeFieldRootProps,
  type DateRangeFieldRootEmits,
} from 'reka-ui'
import { dateRangeField } from '../../../theme/date-range-field.js'
import type { DateFieldVariants } from '../../../theme/date-field.js'
import { NwDateRangeFieldInput } from './parts.js'
import { cn } from '../../../utils/index.js'
export interface NwDateRangeFieldProps extends DateRangeFieldRootProps {
  class?: HTMLAttributes['class']
  size?: DateFieldVariants['size']
  invalid?: boolean
}
const props = defineProps<NwDateRangeFieldProps>()
const emits = defineEmits<DateRangeFieldRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'size', 'invalid'), emits)
const ui = computed(() => dateRangeField({ size: props.size, invalid: props.invalid }))
</script>
<template>
  <DateRangeFieldRoot
    v-slot="scope"
    v-bind="forwarded"
    :aria-invalid="props.invalid || undefined"
    :class="ui.root({ class: cn(props.class) })"
  >
    <slot v-bind="scope">
      <NwDateRangeFieldInput
        v-for="(segment, i) in scope.segments.start"
        :key="`start-${i}`"
        :part="segment.part"
        type="start"
        >{{ segment.value }}</NwDateRangeFieldInput
      >
      <span :class="ui.separator()" aria-hidden="true">–</span>
      <NwDateRangeFieldInput
        v-for="(segment, i) in scope.segments.end"
        :key="`end-${i}`"
        :part="segment.part"
        type="end"
        >{{ segment.value }}</NwDateRangeFieldInput
      >
    </slot>
  </DateRangeFieldRoot>
</template>
