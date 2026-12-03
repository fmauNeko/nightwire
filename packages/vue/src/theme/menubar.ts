import { tv } from '../utils/tv.js'
import { focus } from './shared.js'

/** Horizontal bar of menu triggers; the menus themselves use the shared menu recipe. */
export const menubar = tv({
  slots: {
    root: 'cut flex w-fit items-center gap-1 p-1 font-sans [--nw-cut:0.5rem] [--nw-edge:var(--nw-line-strong)] [--nw-fill:var(--nw-canvas-subtle)]',
    trigger: [
      'inline-flex min-h-8 cursor-pointer items-center gap-2 rounded-xs px-3 text-sm font-medium text-fg-muted select-none',
      'transition-colors duration-75 ease-standard motion-reduce:transition-none',
      'hover:bg-panel-hover hover:text-fg',
      'data-highlighted:bg-primary-soft data-highlighted:text-fg data-[state=open]:bg-primary-soft data-[state=open]:text-fg',
      'data-disabled:pointer-events-none data-disabled:text-fg-disabled',
      focus,
    ],
  },
})
