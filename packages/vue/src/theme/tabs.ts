/** Slot classes for NwTabs. */
export const tabsSlots = {
  list: 'flex flex-wrap gap-1 border-b border-line pb-2',
  vertical: 'flex-col items-start',
  trigger:
    'min-h-8 rounded-sm px-3 text-sm text-fg-muted hover:bg-panel-hover hover:text-fg data-[state=active]:bg-panel-active data-[state=active]:font-semibold data-[state=active]:text-fg',
  content: 'rounded-sm py-3',
} as const
