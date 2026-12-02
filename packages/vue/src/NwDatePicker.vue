<script setup lang="ts">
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
import { useThemeAttrs } from './context.js'
import { entry, interactive, panel } from './theme.js'
import type { NwSize } from './theme.js'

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
const arrow = `grid size-8 shrink-0 place-items-center rounded-sm hover:bg-panel-hover ${interactive}`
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
    <DatePickerAnchor
      :class="[
        entry({ size }),
        'flex items-center justify-between gap-1 px-2 focus-within:outline-2 focus-within:outline-ring',
      ]"
    >
      <DatePickerField
        v-bind="$attrs"
        v-slot="{ segments }"
        :aria-label="label"
        class="inline-flex min-w-0 flex-wrap items-center"
      >
        <DatePickerInput
          v-for="{ part, value } in segments"
          :key="part"
          :part="part"
          class="rounded-xs px-0.5 tabular-nums focus:bg-panel-active data-placeholder:text-fg-muted"
          >{{ value }}</DatePickerInput
        >
      </DatePickerField>
      <DatePickerTrigger :aria-label="calendarLabel" :title="calendarLabel" :class="arrow"
        ><CalendarDays aria-hidden="true" class="size-4"
      /></DatePickerTrigger>
    </DatePickerAnchor>
    <DatePickerContent v-bind="theme" :aria-label="label" :side-offset="4" :class="panel">
      <DatePickerCalendar v-slot="{ weekDays, grid }">
        <DatePickerHeader class="mb-2 flex items-center justify-between gap-1">
          <DatePickerPrev :class="arrow"
            ><ChevronLeft aria-hidden="true" class="size-4 rtl:rotate-180"
          /></DatePickerPrev>
          <DatePickerHeading class="text-sm font-semibold" />
          <DatePickerNext :class="arrow"
            ><ChevronRight aria-hidden="true" class="size-4 rtl:rotate-180"
          /></DatePickerNext>
        </DatePickerHeader>
        <DatePickerGrid
          v-for="month in grid"
          :key="month.value.toString()"
          class="w-full border-separate border-spacing-0.5"
        >
          <DatePickerGridHead>
            <DatePickerGridRow>
              <DatePickerHeadCell
                v-for="(day, index) in weekDays"
                :key="index"
                class="px-0.5 text-center text-xs font-medium text-fg-muted"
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
                  :class="[
                    'grid size-8 place-items-center rounded-sm text-sm tabular-nums hover:bg-panel-hover data-selected:bg-primary data-selected:text-on-primary data-today:font-bold data-outside-view:text-fg-muted',
                    interactive,
                  ]"
                />
              </DatePickerCell>
            </DatePickerGridRow>
          </DatePickerGridBody>
        </DatePickerGrid>
      </DatePickerCalendar>
    </DatePickerContent>
  </DatePickerRoot>
</template>
