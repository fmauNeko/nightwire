import { tv } from '../utils/index.js'
import { focus } from './shared.js'

export const stepper = tv({
  slots: {
    root: 'flex min-w-0 gap-4 text-fg data-[orientation=vertical]:flex-col',
    item: 'group/step relative flex min-w-0 flex-1 flex-col gap-2 data-[orientation=vertical]:flex-none data-[orientation=vertical]:pb-6',
    trigger: `flex min-h-10 items-center gap-3 rounded-sm text-start text-fg-muted data-[state=active]:text-fg disabled:cursor-not-allowed disabled:text-fg-disabled ${focus}`,
    indicator:
      'cut inline-flex size-9 shrink-0 items-center justify-center font-mono text-sm text-fg-muted [--nw-cut:8px] [--nw-edge:var(--nw-line-strong)] [--nw-fill:var(--nw-canvas-subtle)] [--nw-glow-color:var(--_ink)] group-data-[state=active]/step:text-fg group-data-[state=active]/step:glow-sm group-data-[state=active]/step:[--nw-edge:var(--_ink)] group-data-[state=active]/step:[--nw-fill:var(--_soft)] group-data-[state=completed]/step:text-success group-data-[state=completed]/step:[--nw-edge:var(--nw-success)] group-data-[state=completed]/step:[--nw-fill:var(--nw-success-soft)]',
    step: 'group-data-[state=completed]/step:hidden',
    done: 'hidden size-4 group-data-[state=completed]/step:block',
    doneLabel: 'sr-only hidden group-data-[state=completed]/step:inline',
    title: 'font-display text-base font-semibold text-fg',
    description: 'text-sm text-fg-muted',
    separator:
      'h-px w-full bg-line data-[orientation=vertical]:absolute data-[orientation=vertical]:start-4.5 data-[orientation=vertical]:top-11 data-[orientation=vertical]:h-[calc(100%-2.75rem)] data-[orientation=vertical]:w-px data-[state=completed]:bg-wire',
  },
})
