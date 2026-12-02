/** Slot classes for NwBreadcrumbs. */
export const breadcrumbsSlots = {
  list: 'flex flex-wrap items-center gap-2 text-sm',
  item: 'inline-flex items-center gap-2',
  separator: 'size-4 text-fg-muted rtl:rotate-180',
  current: 'font-semibold',
  link: 'rounded-xs text-fg-muted underline underline-offset-3 hover:text-fg',
} as const
