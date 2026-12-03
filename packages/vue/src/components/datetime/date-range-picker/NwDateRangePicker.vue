<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  DateRangePickerRoot,
  useForwardPropsEmits,
  type DateRangePickerRootProps,
  type DateRangePickerRootEmits,
} from 'reka-ui'
import { CalendarDays, ChevronLeft, ChevronRight } from '@lucide/vue'
import { dateRangePicker } from '../../../theme/date-range-picker.js'
import type { DatePickerVariants } from '../../../theme/date-picker.js'
import { rangeCalendar } from '../../../theme/range-calendar.js'
import { cn } from '../../../utils/index.js'
import {
  NwDateRangePickerAnchor,
  NwDateRangePickerField,
  NwDateRangePickerInput,
  NwDateRangePickerTrigger,
  NwDateRangePickerContent,
  NwDateRangePickerCalendar,
  NwDateRangePickerHeader,
  NwDateRangePickerHeading,
  NwDateRangePickerPrev,
  NwDateRangePickerNext,
  NwDateRangePickerGrid,
  NwDateRangePickerGridHead,
  NwDateRangePickerGridBody,
  NwDateRangePickerGridRow,
  NwDateRangePickerHeadCell,
  NwDateRangePickerCell,
  NwDateRangePickerCellTrigger,
} from './parts.js'
export interface NwDateRangePickerProps extends DateRangePickerRootProps {
  class?: HTMLAttributes['class']
  size?: DatePickerVariants['size']
  invalid?: boolean
  label?: string
  triggerLabel?: string
}
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<NwDateRangePickerProps>(), {
  label: 'Date range',
  triggerLabel: 'Open calendar',
})
const emits = defineEmits<DateRangePickerRootEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'size', 'invalid', 'label', 'triggerLabel'),
  emits,
)
const ui = computed(() => dateRangePicker({ size: props.size, invalid: props.invalid }))
const cal = rangeCalendar()
</script>
<template>
  <DateRangePickerRoot v-slot="scope" v-bind="forwarded">
    <slot v-bind="scope">
      <NwDateRangePickerAnchor as-child>
        <NwDateRangePickerField
          v-slot="field"
          v-bind="$attrs"
          :aria-label="props.label"
          :aria-invalid="props.invalid || undefined"
          :class="ui.root({ class: cn(props.class) })"
        >
          <NwDateRangePickerInput
            v-for="(segment, i) in field.segments.start"
            :key="'start-' + i"
            :part="segment.part"
            type="start"
            >{{ segment.value }}</NwDateRangePickerInput
          >
          <span :class="ui.separator()" aria-hidden="true">–</span>
          <NwDateRangePickerInput
            v-for="(segment, i) in field.segments.end"
            :key="'end-' + i"
            :part="segment.part"
            type="end"
            >{{ segment.value }}</NwDateRangePickerInput
          >
          <NwDateRangePickerTrigger :aria-label="props.triggerLabel"
            ><CalendarDays class="size-4" aria-hidden="true"
          /></NwDateRangePickerTrigger>
        </NwDateRangePickerField>
      </NwDateRangePickerAnchor>
      <NwDateRangePickerContent :aria-label="props.label">
        <NwDateRangePickerCalendar v-slot="{ grid, weekDays }" disable-days-outside-current-view>
          <NwDateRangePickerHeader
            ><NwDateRangePickerPrev
              ><ChevronLeft class="size-4" aria-hidden="true" /></NwDateRangePickerPrev
            ><NwDateRangePickerHeading /><NwDateRangePickerNext
              ><ChevronRight class="size-4" aria-hidden="true" /></NwDateRangePickerNext
          ></NwDateRangePickerHeader>
          <div :class="cal.months()">
            <NwDateRangePickerGrid v-for="month in grid" :key="month.value.toString()">
              <NwDateRangePickerGridHead
                ><NwDateRangePickerGridRow
                  ><NwDateRangePickerHeadCell v-for="(day, i) in weekDays" :key="i">{{
                    day
                  }}</NwDateRangePickerHeadCell></NwDateRangePickerGridRow
                ></NwDateRangePickerGridHead
              >
              <NwDateRangePickerGridBody
                ><NwDateRangePickerGridRow v-for="(week, i) in month.rows" :key="i"
                  ><NwDateRangePickerCell v-for="day in week" :key="day.toString()" :date="day"
                    ><NwDateRangePickerCellTrigger
                      :day="day"
                      :month="month.value" /></NwDateRangePickerCell></NwDateRangePickerGridRow
              ></NwDateRangePickerGridBody>
            </NwDateRangePickerGrid>
          </div>
        </NwDateRangePickerCalendar>
      </NwDateRangePickerContent>
    </slot>
  </DateRangePickerRoot>
</template>
