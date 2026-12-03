<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  YearRangePickerRoot,
  useForwardPropsEmits,
  type YearRangePickerRootProps,
  type YearRangePickerRootEmits,
} from 'reka-ui'
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { yearRangePicker } from '../../../theme/year-range-picker.js'
import { cn } from '../../../utils/index.js'
import {
  NwYearRangePickerHeader,
  NwYearRangePickerHeading,
  NwYearRangePickerPrev,
  NwYearRangePickerNext,
  NwYearRangePickerGrid,
  NwYearRangePickerGridBody,
  NwYearRangePickerGridRow,
  NwYearRangePickerCell,
  NwYearRangePickerCellTrigger,
} from './parts.js'
export interface NwYearRangePickerProps extends YearRangePickerRootProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwYearRangePickerProps>()
const emits = defineEmits<YearRangePickerRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = yearRangePicker()
</script>
<template>
  <YearRangePickerRoot
    v-slot="scope"
    v-bind="forwarded"
    :class="ui.root({ class: cn(props.class) })"
  >
    <slot v-bind="scope">
      <NwYearRangePickerHeader
        ><NwYearRangePickerPrev
          ><ChevronLeft class="size-4" aria-hidden="true" /></NwYearRangePickerPrev
        ><NwYearRangePickerHeading /><NwYearRangePickerNext
          ><ChevronRight class="size-4" aria-hidden="true" /></NwYearRangePickerNext
      ></NwYearRangePickerHeader>
      <NwYearRangePickerGrid
        ><NwYearRangePickerGridBody
          ><NwYearRangePickerGridRow v-for="(row, i) in scope.grid.rows" :key="i"
            ><NwYearRangePickerCell v-for="year in row" :key="year.toString()" :date="year"
              ><NwYearRangePickerCellTrigger
                :year="
                  year
                " /></NwYearRangePickerCell></NwYearRangePickerGridRow></NwYearRangePickerGridBody
      ></NwYearRangePickerGrid>
    </slot>
  </YearRangePickerRoot>
</template>
