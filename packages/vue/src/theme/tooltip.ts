import { tv } from '../utils/tv.js'

/** Small cut-corner label on the top layer; instant re-opens between triggers skip the zoom. */
export const tooltip = tv({
  slots: {
    content: [
      'cut z-(--nw-z-tooltip) w-max max-w-72 px-2 py-1 [--nw-cut:0.375rem] [--nw-edge:var(--nw-line-strong)] [--nw-fill:var(--nw-panel-active)]',
      'font-sans text-xs leading-snug font-medium text-fg select-none origin-(--reka-popper-transform-origin)',
      'data-[state=delayed-open]:animate-zoom-in data-[state=instant-open]:animate-fade-in data-[state=closed]:animate-fade-out',
      'motion-reduce:animate-none',
    ],
    arrow: '-translate-y-px fill-panel-active stroke-line-strong',
  },
})
