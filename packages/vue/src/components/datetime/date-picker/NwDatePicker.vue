<script setup lang="ts">
import { arrow, datePickerSlots } from '../../../theme/date-picker.js'
import { CalendarDays, ChevronLeft, ChevronRight } from '@lucide/vue'
import type { DateValue } from '@internationalized/date'
import {
  DatePickerRoot,
  DatePickerAnchor,
  DatePickerField,
  DatePickerInput,
  DatePickerTrigger,
  DatePickerContent,
  DatePickerCalendar,
  DatePickerHeader,
  DatePickerHeading,
  DatePickerPrev,
  DatePickerNext,
  DatePickerGrid,
  DatePickerGridHead,
  DatePickerGridRow,
  DatePickerHeadCell,
  DatePickerGridBody,
  DatePickerCell,
  DatePickerCellTrigger,
} from 'reka-ui'
import { useThemeAttrs } from '../../../foundations/context.js'
import { entry, interactive, panel } from '../../../theme/shared.js'
import type { NwSize } from '../../../types.js'

defineOptions({ inheritAttrs: false })
withDefaults(
  defineProps<{
    readonly id?: string
    readonly name?: string
    readonly label: string
    readonly disabled?: boolean
    readonly required?: boolean
    readonly min?: DateValue
    readonly max?: DateValue
    readonly placeholder?: DateValue
    readonly size?: NwSize
    readonly calendarLabel?: string
  }>(),
  { calendarLabel: 'Open calendar' },
)
const model = defineModel<DateValue>()
const theme = useThemeAttrs()
</script>
<template>
  <DatePickerRoot
    v-model="model"
    :id="id"
    :name="name"
    :min-value="min"
    :max-value="max"
    :placeholder="placeholder"
    :disabled="disabled"
    :required="required"
    granularity="day"
    close-on-select
    prevent-deselect
    weekday-format="short"
  >
    <DatePickerAnchor :class="[entry({ size }), datePickerSlots.anchor]">
      <DatePickerField
        v-bind="$attrs"
        v-slot="{ segments }"
        :aria-label="label"
        :class="datePickerSlots.field"
      >
        <DatePickerInput
          v-for="{ part, value } in segments"
          :key="part"
          :part="part"
          :class="datePickerSlots.segment"
          >{{ value }}</DatePickerInput
        >
      </DatePickerField>
      <DatePickerTrigger :aria-label="calendarLabel" :title="calendarLabel" :class="arrow"
        ><CalendarDays aria-hidden="true" :class="datePickerSlots.calendarIcon"
      /></DatePickerTrigger>
    </DatePickerAnchor>
    <DatePickerContent v-bind="theme" :aria-label="label" :side-offset="4" :class="panel">
      <DatePickerCalendar v-slot="{ weekDays, grid }">
        <DatePickerHeader :class="datePickerSlots.header">
          <DatePickerPrev :class="arrow"
            ><ChevronLeft aria-hidden="true" :class="datePickerSlots.directionIcon"
          /></DatePickerPrev>
          <DatePickerHeading :class="datePickerSlots.heading" />
          <DatePickerNext :class="arrow"
            ><ChevronRight aria-hidden="true" :class="datePickerSlots.directionIcon"
          /></DatePickerNext>
        </DatePickerHeader>
        <DatePickerGrid
          v-for="month in grid"
          :key="month.value.toString()"
          :class="datePickerSlots.grid"
        >
          <DatePickerGridHead>
            <DatePickerGridRow>
              <DatePickerHeadCell
                v-for="(day, index) in weekDays"
                :key="index"
                :class="datePickerSlots.weekday"
                >{{ day }}</DatePickerHeadCell
              >
            </DatePickerGridRow>
          </DatePickerGridHead>
          <DatePickerGridBody>
            <DatePickerGridRow v-for="(week, index) in month.rows" :key="index">
              <DatePickerCell v-for="day in week" :key="day.toString()" :date="day">
                <DatePickerCellTrigger
                  :day="day"
                  :month="month.value"
                  :class="[datePickerSlots.day, interactive]"
                />
              </DatePickerCell>
            </DatePickerGridRow>
          </DatePickerGridBody>
        </DatePickerGrid>
      </DatePickerCalendar>
    </DatePickerContent>
  </DatePickerRoot>
</template>
