<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  DatePickerRoot,
  useForwardPropsEmits,
  type DatePickerRootProps,
  type DatePickerRootEmits,
} from 'reka-ui'
import { CalendarDays, ChevronLeft, ChevronRight } from '@lucide/vue'
import { datePicker, type DatePickerVariants } from '../../../theme/date-picker.js'
import { calendar } from '../../../theme/calendar.js'
import { cn } from '../../../utils/index.js'
import {
  NwDatePickerAnchor,
  NwDatePickerField,
  NwDatePickerInput,
  NwDatePickerTrigger,
  NwDatePickerContent,
  NwDatePickerCalendar,
  NwDatePickerHeader,
  NwDatePickerHeading,
  NwDatePickerPrev,
  NwDatePickerNext,
  NwDatePickerGrid,
  NwDatePickerGridHead,
  NwDatePickerGridBody,
  NwDatePickerGridRow,
  NwDatePickerHeadCell,
  NwDatePickerCell,
  NwDatePickerCellTrigger,
} from './parts.js'
export interface NwDatePickerProps extends DatePickerRootProps {
  class?: HTMLAttributes['class']
  size?: DatePickerVariants['size']
  invalid?: boolean
  label?: string
  triggerLabel?: string
}
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<NwDatePickerProps>(), {
  label: 'Date',
  triggerLabel: 'Open calendar',
})
const emits = defineEmits<DatePickerRootEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'size', 'invalid', 'label', 'triggerLabel'),
  emits,
)
const ui = computed(() => datePicker({ size: props.size, invalid: props.invalid }))
const cal = calendar()
</script>
<template>
  <DatePickerRoot v-slot="scope" v-bind="forwarded">
    <slot v-bind="scope">
      <NwDatePickerAnchor as-child>
        <NwDatePickerField
          v-slot="field"
          v-bind="$attrs"
          :aria-label="props.label"
          :aria-invalid="props.invalid || undefined"
          :class="ui.root({ class: cn(props.class) })"
        >
          <NwDatePickerInput v-for="(segment, i) in field.segments" :key="i" :part="segment.part">{{
            segment.value
          }}</NwDatePickerInput>
          <NwDatePickerTrigger :aria-label="props.triggerLabel"
            ><CalendarDays class="size-4" aria-hidden="true"
          /></NwDatePickerTrigger>
        </NwDatePickerField>
      </NwDatePickerAnchor>
      <NwDatePickerContent :aria-label="props.label">
        <NwDatePickerCalendar v-slot="{ grid, weekDays }" disable-days-outside-current-view>
          <NwDatePickerHeader
            ><NwDatePickerPrev><ChevronLeft class="size-4" aria-hidden="true" /></NwDatePickerPrev
            ><NwDatePickerHeading /><NwDatePickerNext
              ><ChevronRight class="size-4" aria-hidden="true" /></NwDatePickerNext
          ></NwDatePickerHeader>
          <div :class="cal.months()">
            <NwDatePickerGrid v-for="month in grid" :key="month.value.toString()">
              <NwDatePickerGridHead
                ><NwDatePickerGridRow
                  ><NwDatePickerHeadCell v-for="(day, i) in weekDays" :key="i">{{
                    day
                  }}</NwDatePickerHeadCell></NwDatePickerGridRow
                ></NwDatePickerGridHead
              >
              <NwDatePickerGridBody
                ><NwDatePickerGridRow v-for="(week, i) in month.rows" :key="i"
                  ><NwDatePickerCell v-for="day in week" :key="day.toString()" :date="day"
                    ><NwDatePickerCellTrigger
                      :day="day"
                      :month="month.value" /></NwDatePickerCell></NwDatePickerGridRow
              ></NwDatePickerGridBody>
            </NwDatePickerGrid>
          </div>
        </NwDatePickerCalendar>
      </NwDatePickerContent>
    </slot>
  </DatePickerRoot>
</template>
