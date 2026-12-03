import { focus } from './shared.js'
import { tv } from '../utils/index.js'

/**
 * Swatch grid on Reka's listbox. Items are cut surfaces: the chamfer edge paints transparent and
 * takes the primary ink when the swatch is selected.
 */
export const colorSwatchPicker = tv({
  slots: {
    root: `grid grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))] gap-2 rounded-md outline-none data-disabled:opacity-55 ${focus}`,
    item: [
      'cut relative flex size-11 cursor-pointer items-center justify-center [--nw-cut:0.375rem]',
      '[--nw-edge:transparent] [--nw-fill:transparent]',
      'hover:[--nw-edge:var(--nw-line-bright)] hover:[--nw-fill:var(--nw-panel-hover)]',
      'active:[--nw-fill:var(--nw-panel-active)]',
      'data-highlighted:[--nw-edge:var(--nw-line-bright)] data-highlighted:[--nw-fill:var(--nw-panel-hover)]',
      'data-[state=checked]:[--nw-edge:var(--nw-primary)] data-[state=checked]:glow-sm',
      focus,
      'data-disabled:pointer-events-none data-disabled:opacity-55',
    ].join(' '),
    check:
      'absolute end-0 bottom-0 flex size-5 items-center justify-center rounded-full bg-canvas text-fg shadow-sm',
  },
})
