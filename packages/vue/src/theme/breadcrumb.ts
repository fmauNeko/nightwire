import { tv } from '../utils/index.js'
import { focus } from './shared.js'

export const breadcrumb = tv({
  slots: {
    root: 'text-sm leading-snug text-fg-muted',
    list: 'flex flex-wrap items-center gap-x-2 gap-y-1',
    item: 'inline-flex min-w-0 items-center gap-2',
    link: `inline-flex min-h-6 items-center truncate rounded-xs text-fg-muted underline decoration-line-strong underline-offset-4 transition-colors [--nw-glow-color:var(--nw-link)] hover:text-link hover:decoration-link hover:text-glow motion-reduce:transition-none ${focus}`,
    page: 'truncate font-semibold text-fg',
    separator: 'inline-flex shrink-0 items-center text-fg-faint select-none',
    ellipsis: 'inline-flex size-6 items-center justify-center text-fg-subtle',
  },
})
