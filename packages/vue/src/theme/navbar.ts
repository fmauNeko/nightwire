import { tv } from '../utils/index.js'
import { focus } from './shared.js'

export const navbar = tv({
  slots: {
    root: 'relative flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line bg-canvas-subtle px-4 py-3 after:pointer-events-none after:absolute after:inset-x-0 after:-bottom-px after:h-px after:bg-wire after:opacity-60',
    links: 'flex min-w-0 flex-wrap items-center gap-3',
    brand: `inline-flex min-h-8 items-center gap-2 rounded-xs font-display font-bold tracking-tight text-fg no-underline ${focus}`,
    link: `relative inline-flex min-h-8 items-center rounded-sm px-2 text-sm font-medium text-fg-muted no-underline transition-colors hover:bg-panel-hover hover:text-fg aria-[current=page]:text-fg aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-2 aria-[current=page]:after:bottom-0 aria-[current=page]:after:h-0.5 aria-[current=page]:after:bg-wire motion-reduce:transition-none ${focus}`,
    actions: 'flex flex-wrap items-center gap-2',
  },
})
