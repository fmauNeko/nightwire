import { tv } from '../utils/index.js'
import { focus } from './shared.js'
import { navRail } from './navigation.js'

export const sidenav = tv({
  slots: {
    root: 'min-w-0 [--_ink:var(--nw-primary)]',
    list: 'grid gap-0.5',
    item: 'min-w-0',
    link: `relative flex min-h-8 items-center rounded-sm px-3 py-1 text-sm text-fg-muted no-underline transition-colors hover:bg-panel-hover hover:text-fg aria-[current=page]:bg-primary-soft aria-[current=page]:font-semibold aria-[current=page]:text-fg aria-[current=page]:${navRail.replaceAll(' ', ' aria-[current=page]:')} motion-reduce:transition-none ${focus}`,
    group: 'grid gap-1',
    groupLabel:
      'px-3 pt-3 pb-1 font-mono text-2xs font-semibold tracking-widest text-fg-subtle uppercase',
  },
})
