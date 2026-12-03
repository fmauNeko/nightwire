import { tv } from '../utils/index.js'
import { navDisabled, navFocus, navRow } from './navigation.js'

export type AccordionVariant = 'line' | 'panel' | 'ghost'

export const accordion = tv({
  slots: {
    root: 'group/accordion flex flex-col border-t border-line text-fg data-[variant=ghost]:gap-1 data-[variant=ghost]:border-t-0 data-[variant=panel]:gap-2 data-[variant=panel]:border-t-0',
    item: 'border-b border-line group-data-[variant=ghost]/accordion:border-b-0 group-data-[variant=panel]/accordion:cut group-data-[variant=panel]/accordion:[--nw-edge:var(--nw-line-strong)] group-data-[variant=panel]/accordion:[--nw-fill:var(--nw-panel)] group-data-[variant=panel]/accordion:data-[state=open]:[--nw-edge:var(--nw-primary)]',
    trigger: `group/trigger flex min-h-11 w-full items-center gap-3 rounded-sm px-2 py-3 text-start font-display text-base font-semibold tracking-tight text-fg-muted data-[state=open]:text-fg group-data-[variant=panel]/accordion:px-4 ${navRow} ${navFocus} ${navDisabled}`,
    icon: 'ms-auto size-4 shrink-0 text-fg-faint transition-transform duration-200 group-data-[state=open]/trigger:rotate-45 group-data-[state=open]/trigger:text-primary motion-reduce:transition-none',
    content:
      'overflow-hidden text-sm leading-normal text-fg-muted data-[state=open]:animate-fade-in motion-reduce:animate-none',
    body: 'px-2 pb-3 group-data-[variant=panel]/accordion:px-4',
  },
})
