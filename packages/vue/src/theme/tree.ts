import { tv } from '../utils/index.js'
import { focus } from './shared.js'
import { navRail } from './navigation.js'

export const tree = tv({
  slots: {
    root: 'min-w-0 space-y-0.5 text-sm text-fg [--_ink:var(--nw-primary)]',
    item: `group/tree-item relative flex min-h-9 cursor-pointer items-center gap-2 rounded-sm py-1 ps-[calc((var(--nw-tree-level)-1)*1.25rem+0.5rem)] pe-3 text-fg-muted transition-colors hover:bg-panel-hover hover:text-fg data-disabled:pointer-events-none data-disabled:text-fg-disabled data-selected:bg-primary-soft data-selected:text-fg data-selected:${navRail.replaceAll(' ', ' data-selected:')} motion-reduce:transition-none ${focus}`,
    chevron:
      'size-4 shrink-0 text-fg-faint transition-transform group-data-expanded/tree-item:rotate-90 rtl:rotate-180 rtl:group-data-expanded/tree-item:rotate-90 motion-reduce:transition-none',
    leaf: 'grid size-4 shrink-0 place-items-center',
    leafMark: 'size-1.5 rotate-45 bg-line-bright',
  },
})
