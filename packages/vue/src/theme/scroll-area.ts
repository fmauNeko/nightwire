import { tv } from '../utils/index.js'

export const scrollArea = tv({
  slots: {
    root: 'relative overflow-hidden',
    viewport:
      'size-full rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring',
    scrollbar:
      'flex touch-none border-line p-0.5 transition-colors select-none data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:border-t data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2.5 data-[orientation=vertical]:border-s motion-reduce:transition-none',
    thumb:
      'relative flex-1 rounded-xs bg-primary/50 transition-colors hover:bg-primary hover:glow-sm motion-reduce:transition-none',
    corner: 'bg-canvas-subtle',
  },
})
