<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  MonthRangePickerRoot,
  useForwardPropsEmits,
  type MonthRangePickerRootProps,
  type MonthRangePickerRootEmits,
} from 'reka-ui'
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { monthRangePicker } from '../../../theme/month-range-picker.js'
import { cn } from '../../../utils/index.js'
import {
  NwMonthRangePickerHeader,
  NwMonthRangePickerHeading,
  NwMonthRangePickerPrev,
  NwMonthRangePickerNext,
  NwMonthRangePickerGrid,
  NwMonthRangePickerGridBody,
  NwMonthRangePickerGridRow,
  NwMonthRangePickerCell,
  NwMonthRangePickerCellTrigger,
} from './parts.js'
export interface NwMonthRangePickerProps extends MonthRangePickerRootProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwMonthRangePickerProps>()
const emits = defineEmits<MonthRangePickerRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = monthRangePicker()
</script>
<template>
  <MonthRangePickerRoot
    v-slot="scope"
    v-bind="forwarded"
    :class="ui.root({ class: cn(props.class) })"
  >
    <slot v-bind="scope">
      <NwMonthRangePickerHeader
        ><NwMonthRangePickerPrev
          ><ChevronLeft class="size-4" aria-hidden="true" /></NwMonthRangePickerPrev
        ><NwMonthRangePickerHeading /><NwMonthRangePickerNext
          ><ChevronRight class="size-4" aria-hidden="true" /></NwMonthRangePickerNext
      ></NwMonthRangePickerHeader>
      <NwMonthRangePickerGrid
        ><NwMonthRangePickerGridBody
          ><NwMonthRangePickerGridRow v-for="(row, i) in scope.grid.rows" :key="i"
            ><NwMonthRangePickerCell v-for="month in row" :key="month.toString()" :date="month"
              ><NwMonthRangePickerCellTrigger
                :month="
                  month
                " /></NwMonthRangePickerCell></NwMonthRangePickerGridRow></NwMonthRangePickerGridBody
      ></NwMonthRangePickerGrid>
    </slot>
  </MonthRangePickerRoot>
</template>
