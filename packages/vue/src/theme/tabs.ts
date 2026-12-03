import { tv } from '../utils/index.js'
import { focus } from './shared.js'
import { navFocus } from './navigation.js'

export type TabsVariant = 'line' | 'segment'

export const tabs = tv({
  slots: {
    root: 'group/tabs flex min-w-0 flex-col gap-4 text-fg data-[orientation=vertical]:flex-row data-[orientation=vertical]:items-start',
    list: 'relative flex flex-wrap items-stretch gap-1 border-b border-line group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:border-e group-data-[orientation=vertical]/tabs:border-b-0 group-data-[stretch=true]/tabs:self-stretch group-data-[variant=segment]/tabs:cut group-data-[variant=segment]/tabs:self-start group-data-[variant=segment]/tabs:border-0 group-data-[variant=segment]/tabs:p-1 group-data-[variant=segment]/tabs:[--nw-edge:var(--nw-line)] group-data-[variant=segment]/tabs:[--nw-fill:var(--nw-canvas-subtle)]',
    trigger: `relative inline-flex min-h-10 items-center justify-center gap-2 rounded-t-sm px-3 py-2 font-display text-sm font-semibold tracking-wide text-fg-muted transition-colors hover:text-fg data-[state=active]:text-fg disabled:cursor-not-allowed disabled:text-fg-disabled group-data-[orientation=vertical]/tabs:justify-start group-data-[orientation=vertical]/tabs:rounded-s-sm group-data-[orientation=vertical]/tabs:rounded-t-none group-data-[size=lg]/tabs:min-h-12 group-data-[size=lg]/tabs:px-4 group-data-[size=lg]/tabs:text-base group-data-[size=sm]/tabs:min-h-8 group-data-[size=sm]/tabs:px-2 group-data-[size=sm]/tabs:py-1 group-data-[size=sm]/tabs:text-xs group-data-[stretch=true]/tabs:flex-1 group-data-[variant=line]/tabs:hover:bg-panel-hover group-data-[variant=segment]/tabs:cut group-data-[variant=segment]/tabs:[--nw-cut:6px] group-data-[variant=segment]/tabs:[--nw-edge:transparent] group-data-[variant=segment]/tabs:[--nw-fill:transparent] group-data-[variant=segment]/tabs:data-[state=active]:[--nw-edge:var(--_ink)] group-data-[variant=segment]/tabs:data-[state=active]:[--nw-fill:var(--_soft)] motion-reduce:transition-none ${navFocus}`,
    content: `min-w-0 flex-1 rounded-sm text-sm leading-normal ${focus}`,
    indicator:
      'pointer-events-none absolute bottom-0 left-0 h-0.5 w-(--reka-tabs-indicator-size) translate-x-(--reka-tabs-indicator-position) bg-(color:--_ink) glow-sm transition-[width,height,transform] duration-200 ease-out [--nw-glow-color:var(--_ink)] group-data-[orientation=vertical]/tabs:top-0 group-data-[orientation=vertical]/tabs:right-0 group-data-[orientation=vertical]/tabs:bottom-auto group-data-[orientation=vertical]/tabs:left-auto group-data-[orientation=vertical]/tabs:h-(--reka-tabs-indicator-size) group-data-[orientation=vertical]/tabs:w-0.5 group-data-[orientation=vertical]/tabs:translate-x-0 group-data-[orientation=vertical]/tabs:translate-y-(--reka-tabs-indicator-position) group-data-[variant=segment]/tabs:hidden motion-reduce:transition-none',
  },
})
