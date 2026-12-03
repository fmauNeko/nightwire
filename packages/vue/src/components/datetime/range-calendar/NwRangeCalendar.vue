<script setup lang="ts">
import { type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  RangeCalendarRoot,
  useForwardPropsEmits,
  type RangeCalendarRootProps,
  type RangeCalendarRootEmits,
} from 'reka-ui'
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { rangeCalendar } from '../../../theme/range-calendar.js'
import { cn } from '../../../utils/index.js'
import {
  NwRangeCalendarHeader,
  NwRangeCalendarHeading,
  NwRangeCalendarPrev,
  NwRangeCalendarNext,
  NwRangeCalendarGrid,
  NwRangeCalendarGridHead,
  NwRangeCalendarGridBody,
  NwRangeCalendarGridRow,
  NwRangeCalendarHeadCell,
  NwRangeCalendarCell,
  NwRangeCalendarCellTrigger,
} from './parts.js'

export interface NwRangeCalendarProps extends RangeCalendarRootProps {
  class?: HTMLAttributes['class']
}
const props = withDefaults(defineProps<NwRangeCalendarProps>(), {
  disableDaysOutsideCurrentView: true,
})
const emits = defineEmits<RangeCalendarRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = rangeCalendar()
</script>

<template>
  <RangeCalendarRoot v-slot="scope" v-bind="forwarded" :class="ui.root({ class: cn(props.class) })">
    <slot v-bind="scope">
      <NwRangeCalendarHeader
        ><NwRangeCalendarPrev><ChevronLeft class="size-4" aria-hidden="true" /></NwRangeCalendarPrev
        ><NwRangeCalendarHeading /><NwRangeCalendarNext
          ><ChevronRight class="size-4" aria-hidden="true" /></NwRangeCalendarNext
      ></NwRangeCalendarHeader>
      <div :class="ui.months()">
        <NwRangeCalendarGrid v-for="month in scope.grid" :key="month.value.toString()">
          <NwRangeCalendarGridHead
            ><NwRangeCalendarGridRow
              ><NwRangeCalendarHeadCell v-for="(day, i) in scope.weekDays" :key="i">{{
                day
              }}</NwRangeCalendarHeadCell></NwRangeCalendarGridRow
            ></NwRangeCalendarGridHead
          >
          <NwRangeCalendarGridBody
            ><NwRangeCalendarGridRow v-for="(week, i) in month.rows" :key="i"
              ><NwRangeCalendarCell v-for="day in week" :key="day.toString()" :date="day"
                ><NwRangeCalendarCellTrigger
                  :day="day"
                  :month="month.value" /></NwRangeCalendarCell></NwRangeCalendarGridRow
          ></NwRangeCalendarGridBody>
        </NwRangeCalendarGrid>
      </div>
    </slot>
  </RangeCalendarRoot>
</template>
