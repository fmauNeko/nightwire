import { tv } from '../utils/index.js'
import { focus } from './shared.js'

export const splitter = tv({
  slots: {
    group: 'flex size-full min-h-0 min-w-0 data-[orientation=vertical]:flex-col',
    panel: 'min-h-0 min-w-0 text-sm text-fg',
    handle: `group/handle relative flex w-px shrink-0 items-center justify-center bg-line-strong transition-colors after:absolute after:inset-y-0 after:-inset-x-1.5 hover:bg-primary data-[orientation=vertical]:h-px data-[orientation=vertical]:w-full data-[orientation=vertical]:after:inset-x-0 data-[orientation=vertical]:after:-inset-y-1.5 data-[state=drag]:bg-primary data-[state=drag]:glow-sm data-disabled:pointer-events-none data-disabled:bg-line motion-reduce:transition-none ${focus}`,
    grip: 'cut relative z-10 flex h-6 w-3 items-center justify-center text-fg-faint [--nw-cut:3px] [--nw-edge:var(--nw-line-strong)] [--nw-fill:var(--nw-panel)] group-hover/handle:text-primary group-data-[orientation=vertical]/handle:h-3 group-data-[orientation=vertical]/handle:w-6',
    gripIcon: 'size-2.5 group-data-[orientation=vertical]/handle:rotate-90',
  },
})
