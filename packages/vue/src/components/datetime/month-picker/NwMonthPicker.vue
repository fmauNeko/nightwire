<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  MonthPickerRoot,
  useForwardPropsEmits,
  type MonthPickerRootProps,
  type MonthPickerRootEmits,
} from 'reka-ui'
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { monthPicker } from '../../../theme/month-picker.js'
import { cn } from '../../../utils/index.js'
import {
  NwMonthPickerHeader,
  NwMonthPickerHeading,
  NwMonthPickerPrev,
  NwMonthPickerNext,
  NwMonthPickerGrid,
  NwMonthPickerGridBody,
  NwMonthPickerGridRow,
  NwMonthPickerCell,
  NwMonthPickerCellTrigger,
} from './parts.js'
export interface NwMonthPickerProps extends MonthPickerRootProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwMonthPickerProps>()
const emits = defineEmits<MonthPickerRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = monthPicker()
</script>
<template>
  <MonthPickerRoot v-slot="scope" v-bind="forwarded" :class="ui.root({ class: cn(props.class) })">
    <slot v-bind="scope">
      <NwMonthPickerHeader
        ><NwMonthPickerPrev><ChevronLeft class="size-4" aria-hidden="true" /></NwMonthPickerPrev
        ><NwMonthPickerHeading /><NwMonthPickerNext
          ><ChevronRight class="size-4" aria-hidden="true" /></NwMonthPickerNext
      ></NwMonthPickerHeader>
      <NwMonthPickerGrid
        ><NwMonthPickerGridBody
          ><NwMonthPickerGridRow v-for="(row, i) in scope.grid.rows" :key="i"
            ><NwMonthPickerCell v-for="month in row" :key="month.toString()" :date="month"
              ><NwMonthPickerCellTrigger
                :month="month" /></NwMonthPickerCell></NwMonthPickerGridRow></NwMonthPickerGridBody
      ></NwMonthPickerGrid>
    </slot>
  </MonthPickerRoot>
</template>
