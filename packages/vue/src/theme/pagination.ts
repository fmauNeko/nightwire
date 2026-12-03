import { tv } from '../utils/index.js'
import { focus } from './shared.js'

export const pagination = tv({
  slots: {
    root: 'group/pagination flex flex-wrap items-center gap-3 text-sm text-fg-muted',
    list: 'flex flex-wrap items-center gap-1',
    item: `cut inline-flex h-9 min-w-9 items-center justify-center gap-1 px-2 font-mono text-sm font-medium text-fg-muted tabular-nums transition-colors [--nw-cut:6px] [--nw-edge:transparent] [--nw-fill:transparent] [--nw-glow-color:var(--_ink)] hover:text-fg hover:[--nw-fill:var(--nw-panel-hover)] data-selected:text-fg data-selected:glow-sm data-selected:[--nw-edge:var(--_ink)] data-selected:[--nw-fill:var(--_soft)] disabled:cursor-not-allowed disabled:text-fg-disabled disabled:hover:[--nw-fill:transparent] group-data-[size=lg]/pagination:h-11 group-data-[size=lg]/pagination:min-w-11 group-data-[size=lg]/pagination:text-base group-data-[size=sm]/pagination:h-8 group-data-[size=sm]/pagination:min-w-8 group-data-[size=sm]/pagination:text-xs motion-reduce:transition-none ${focus}`,
    ellipsis:
      'inline-flex h-9 min-w-9 items-center justify-center text-fg-subtle group-data-[size=lg]/pagination:h-11 group-data-[size=lg]/pagination:min-w-11 group-data-[size=sm]/pagination:h-8 group-data-[size=sm]/pagination:min-w-8',
  },
})
