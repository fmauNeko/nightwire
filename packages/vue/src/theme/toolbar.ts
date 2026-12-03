import { tv } from '../utils/tv.js'
import { focus } from './shared.js'

export const toolbar = tv({
  slots: {
    base: 'flex items-center gap-1 rounded-md border border-line bg-panel p-1 text-fg',
    link: `inline-flex h-8 items-center rounded-sm px-2.5 text-sm font-semibold text-fg-muted no-underline transition-colors hover:bg-panel-hover hover:text-fg motion-reduce:transition-none ${focus}`,
    separator: 'shrink-0 bg-line',
    toggleGroup: 'flex items-center gap-1 data-[orientation=vertical]:flex-col',
  },
  variants: {
    orientation: { horizontal: {}, vertical: { base: 'flex-col items-stretch' } },
    divider: {
      vertical: { separator: 'mx-1 w-px self-stretch' },
      horizontal: { separator: 'my-1 h-px w-full' },
    },
  },
  defaultVariants: { orientation: 'horizontal' },
})
