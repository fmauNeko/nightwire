import { tv } from '../utils/index.js'
import { navDisabled, navFocus, navRow } from './navigation.js'

export const collapsible = tv({
  slots: {
    root: 'text-fg',
    trigger: `inline-flex min-h-10 items-center gap-2 rounded-sm px-3 py-2 text-sm font-semibold text-fg-muted data-[state=open]:text-fg ${navRow} ${navFocus} ${navDisabled}`,
    content:
      'overflow-hidden text-sm text-fg-muted data-[state=open]:animate-fade-in motion-reduce:animate-none',
  },
})
