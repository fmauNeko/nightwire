import { getLocalTimeZone, type DateValue } from '@internationalized/date'
import { h, type FunctionalComponent } from 'vue'

interface MonthFormatter {
  custom(date: Date, options: Intl.DateTimeFormatOptions): string
}

/**
 * Reka shows the short month ("Jan") but names the cell with the long one ("January 2077"); axe's
 * label-content-name-mismatch matches whole words, so the name must contain the visible word.
 */
export function shortMonthCellTrigger<
  P extends { month: DateValue },
  S extends Record<string, unknown>,
>(
  trigger: FunctionalComponent<P, {}, S>,
  formatter: () => MonthFormatter,
): FunctionalComponent<P, {}, S> {
  const part: FunctionalComponent<P, {}, S> = (props, { attrs, slots }) =>
    h(
      trigger,
      {
        'aria-label': formatter().custom(props.month.toDate(getLocalTimeZone()), {
          month: 'short',
          year: 'numeric',
        }),
        ...attrs,
        ...props,
      },
      slots,
    )
  part.inheritAttrs = false
  return part
}
