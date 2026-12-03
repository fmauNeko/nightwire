<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  CalendarRoot,
  useForwardPropsEmits,
  type CalendarRootProps,
  type CalendarRootEmits,
} from 'reka-ui'
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { calendar } from '../../../theme/calendar.js'
import { cn } from '../../../utils/index.js'
import {
  NwCalendarHeader,
  NwCalendarHeading,
  NwCalendarPrev,
  NwCalendarNext,
  NwCalendarGrid,
  NwCalendarGridHead,
  NwCalendarGridBody,
  NwCalendarGridRow,
  NwCalendarHeadCell,
  NwCalendarCell,
  NwCalendarCellTrigger,
} from './parts.js'

export interface NwCalendarProps extends CalendarRootProps {
  class?: HTMLAttributes['class']
}
const props = withDefaults(defineProps<NwCalendarProps>(), { disableDaysOutsideCurrentView: true })
const emits = defineEmits<CalendarRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = computed(() => calendar())
</script>

<template>
  <CalendarRoot v-slot="scope" v-bind="forwarded" :class="ui.root({ class: cn(props.class) })">
    <slot v-bind="scope">
      <NwCalendarHeader>
        <NwCalendarPrev><ChevronLeft class="size-4" aria-hidden="true" /></NwCalendarPrev>
        <NwCalendarHeading />
        <NwCalendarNext><ChevronRight class="size-4" aria-hidden="true" /></NwCalendarNext>
      </NwCalendarHeader>
      <div :class="ui.months()">
        <NwCalendarGrid v-for="month in scope.grid" :key="month.value.toString()">
          <NwCalendarGridHead
            ><NwCalendarGridRow
              ><NwCalendarHeadCell v-for="(day, i) in scope.weekDays" :key="i">{{
                day
              }}</NwCalendarHeadCell></NwCalendarGridRow
            ></NwCalendarGridHead
          >
          <NwCalendarGridBody
            ><NwCalendarGridRow v-for="(week, i) in month.rows" :key="i"
              ><NwCalendarCell v-for="day in week" :key="day.toString()" :date="day"
                ><NwCalendarCellTrigger
                  :day="day"
                  :month="month.value" /></NwCalendarCell></NwCalendarGridRow
          ></NwCalendarGridBody>
        </NwCalendarGrid>
      </div>
    </slot>
  </CalendarRoot>
</template>
