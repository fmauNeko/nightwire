import { interactive } from './shared.js'

/** Reusable keyboard control for Pagination navigation. */
export const cell = `grid min-h-8 min-w-8 place-items-center rounded-sm px-2 text-sm hover:bg-panel-hover data-selected:bg-panel-active data-selected:font-bold ${interactive}`

/** Slot classes for NwPagination. */
export const paginationSlots = {
  list: 'flex flex-wrap items-center gap-1',
  ellipsis: 'px-1',
} as const
