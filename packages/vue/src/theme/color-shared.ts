import { focus } from './shared.js'

/**
 * Alpha checkerboard: swatch fills sit on it, so translucency reads as transparency instead of
 * muddying into the panel behind it.
 */
export const checkerboard =
  '[background-image:conic-gradient(var(--nw-panel-active)_25%,var(--nw-canvas-subtle)_0_50%,var(--nw-panel-active)_0_75%,var(--nw-canvas-subtle)_0)] [background-size:8px_8px]'

/** Draggable pointer handle shared by the color area and slider thumbs. */
export const colorThumb = [
  'block size-6 rounded-full border-2 border-fg bg-transparent shadow-sm outline-none',
  focus,
  'focus-visible:glow-sm',
  'data-disabled:pointer-events-none',
].join(' ')

/** Portalled picker panel: cut corners on the popover layer, above any app stacking context. */
export const pickerSurface = [
  'cut z-(--nw-z-popover) [--nw-cut:0.625rem] [--nw-edge:var(--nw-line-strong)] [--nw-fill:var(--nw-panel)]',
  'font-sans text-sm leading-normal text-fg shadow-md',
  'outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring',
  'origin-(--reka-popper-transform-origin)',
  'data-[state=open]:animate-zoom-in data-[state=closed]:animate-zoom-out motion-reduce:animate-none',
].join(' ')
