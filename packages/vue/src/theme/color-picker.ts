import { focus } from './shared.js'
import { tv } from '../utils/index.js'
import { pickerSurface } from './color-shared.js'

/** Popover color picker: cut-corner trigger, cut-corner floating panel with the channel tools. */
export const colorPicker = tv({
  slots: {
    trigger: [
      'cut inline-flex min-h-10 cursor-pointer items-center justify-center gap-2.5 px-4 py-1.5 [--nw-cut:0.5rem]',
      '[--nw-edge:var(--nw-line-strong)] [--nw-fill:var(--nw-canvas-subtle)]',
      'font-sans text-sm font-semibold text-fg',
      'hover:[--nw-edge:var(--nw-line-bright)] hover:[--nw-fill:var(--nw-panel)]',
      'active:[--nw-fill:var(--nw-panel-active)]',
      focus,
      'focus-visible:glow-sm',
      'disabled:cursor-not-allowed disabled:opacity-55',
      'data-disabled:pointer-events-none data-disabled:opacity-55',
    ].join(' '),
    content: `${pickerSurface} grid max-h-(--reka-popover-content-available-height) w-72 max-w-[calc(100dvw-2rem)] gap-4 overflow-y-auto p-4`,
    header: 'flex items-center justify-between gap-3',
    title: 'font-display text-base font-semibold tracking-tight',
    close: [
      'flex size-8 cursor-pointer items-center justify-center rounded-sm text-fg-subtle',
      'transition-colors duration-150 ease-standard hover:bg-panel-hover hover:text-fg',
      'motion-reduce:transition-none',
      focus,
    ].join(' '),
    label: 'grid gap-1 text-xs text-fg-muted',
  },
})
