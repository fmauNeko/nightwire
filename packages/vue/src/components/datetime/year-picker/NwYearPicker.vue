<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  YearPickerRoot,
  useForwardPropsEmits,
  type YearPickerRootProps,
  type YearPickerRootEmits,
} from 'reka-ui'
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { yearPicker } from '../../../theme/year-picker.js'
import { cn } from '../../../utils/index.js'
import {
  NwYearPickerHeader,
  NwYearPickerHeading,
  NwYearPickerPrev,
  NwYearPickerNext,
  NwYearPickerGrid,
  NwYearPickerGridBody,
  NwYearPickerGridRow,
  NwYearPickerCell,
  NwYearPickerCellTrigger,
} from './parts.js'
export interface NwYearPickerProps extends YearPickerRootProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwYearPickerProps>()
const emits = defineEmits<YearPickerRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = yearPicker()
</script>
<template>
  <YearPickerRoot v-slot="scope" v-bind="forwarded" :class="ui.root({ class: cn(props.class) })">
    <slot v-bind="scope">
      <NwYearPickerHeader
        ><NwYearPickerPrev><ChevronLeft class="size-4" aria-hidden="true" /></NwYearPickerPrev
        ><NwYearPickerHeading /><NwYearPickerNext
          ><ChevronRight class="size-4" aria-hidden="true" /></NwYearPickerNext
      ></NwYearPickerHeader>
      <NwYearPickerGrid
        ><NwYearPickerGridBody
          ><NwYearPickerGridRow v-for="(row, i) in scope.grid.rows" :key="i"
            ><NwYearPickerCell v-for="year in row" :key="year.toString()" :date="year"
              ><NwYearPickerCellTrigger
                :year="year" /></NwYearPickerCell></NwYearPickerGridRow></NwYearPickerGridBody
      ></NwYearPickerGrid>
    </slot>
  </YearPickerRoot>
</template>
