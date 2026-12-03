import type { NwIntent } from '../types.js'
import { focus, overlay } from './shared.js'

/** Builds a variant table for every intent with literal keys, so VariantProps keeps NwIntent. */
export function byIntent<T>(make: (intent: NwIntent) => T): Record<NwIntent, T> {
  return {
    primary: make('primary'),
    secondary: make('secondary'),
    tertiary: make('tertiary'),
    neutral: make('neutral'),
    info: make('info'),
    success: make('success'),
    warning: make('warning'),
    danger: make('danger'),
  }
}

/** Inset focus ring for portalled panels, which receive focus when they hold no focusable child. */
export const panelFocus =
  'outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring'

/** Blurred scrim behind dialogs, alert dialogs, sheets and drawers. */
export const modalOverlay = `${overlay} backdrop-blur-xs data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out motion-reduce:animate-none`

/**
 * Modal panel: header, body and footer padding follow --nw-modal-px / --nw-modal-py, and a wire
 * hairline (::after) glows along the edge that faces the page. Each recipe places that hairline.
 */
export const modalSurface = [
  'z-(--nw-z-modal) flex flex-col overflow-hidden bg-canvas-subtle font-sans text-base leading-normal text-fg',
  '[--nw-modal-px:calc(var(--nw-space-1)*6)] [--nw-modal-py:calc(var(--nw-space-1)*5)]',
  'after:pointer-events-none after:absolute after:z-10 after:bg-wire after:glow-sm',
  panelFocus,
  'motion-reduce:animate-none',
].join(' ')

/**
 * Cut corners for centered modals. The panel is fixed, so the \`cut\` utility (which sets
 * position: relative) cannot be used: the clip cuts the corners and ::before redraws the edge ring.
 */
export const modalChamfer =
  '[--nw-cut:1rem] [clip-path:var(--nw-cut-path)] before:pointer-events-none before:absolute before:inset-0 before:z-10 before:bg-line-strong before:[clip-path:var(--nw-cut-ring)]'

/** Icon button that dismisses an overlay (dialog, sheet, drawer, popover, toast). */
export const dismissButton = `inline-flex shrink-0 cursor-pointer items-center justify-center rounded-sm text-fg-subtle transition-colors duration-150 ease-standard hover:bg-panel-hover hover:text-fg motion-reduce:transition-none ${focus}`

export const modalParts = {
  header: 'relative grid gap-1 border-b border-line px-(--nw-modal-px) pt-(--nw-modal-py) pb-4',
  title: 'font-display text-xl font-semibold tracking-tight text-fg',
  description: 'text-sm text-fg-muted',
  body: 'min-h-0 flex-1 overflow-y-auto overscroll-contain px-(--nw-modal-px) py-4 first:pt-(--nw-modal-py) last:pb-(--nw-modal-py)',
  footer:
    'mt-auto flex flex-wrap items-center justify-end gap-2 border-t border-line bg-canvas-sunken/40 px-(--nw-modal-px) pt-4 pb-(--nw-modal-py)',
  close: `absolute end-3 top-3 z-20 size-9 [&_svg]:size-4.5 ${dismissButton}`,
} as const

/** Room kept at the end of a header so its text never runs under the absolute close button. */
export const modalHeaderCloseGap = 'pe-14'

/** Cut-corner floating panel shared by popovers, hover cards and menus. */
export const floatingSurface = [
  'cut z-(--nw-z-popover) [--nw-cut:0.5rem] [--nw-edge:var(--nw-line-strong)] [--nw-fill:var(--nw-panel)]',
  'font-sans text-sm leading-normal text-fg origin-(--reka-popper-transform-origin)',
  panelFocus,
  'data-[state=open]:animate-zoom-in data-[state=closed]:animate-zoom-out motion-reduce:animate-none',
].join(' ')

/** Translucent fill for floating panels drawn over imagery or busy layouts. */
export const floatingGlass = '[--nw-fill:var(--nw-glass)] backdrop-blur-md'

/** Popper arrow: its fill matches the panel and its stroke continues the panel edge. */
export const floatingArrow = '-translate-y-px fill-panel stroke-line-strong'
