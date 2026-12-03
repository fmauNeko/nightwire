import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/tv.js'
import { byIntent, dismissButton } from './overlays.js'
import { focus, intents } from './shared.js'

/*
 * A cut-corner card with a glowing intent bar on its inline-start edge, kept between the chamfers.
 * Toasts slide in from the edge of their region (read from the viewport data-position through the
 * toaster group), follow the pointer while Reka reports a swipe and fade out once closed.
 */
export const toast = tv({
  slots: {
    viewport:
      'group/toaster pointer-events-none fixed z-(--nw-z-toast) m-0 flex max-h-dvh w-[min(24rem,calc(100vw-2rem))] list-none flex-col gap-2 p-0 outline-none',
    root: [
      'cut pointer-events-auto flex w-full items-start gap-3 py-3 ps-4 pe-3 [--nw-cut:0.625rem] [--nw-edge:var(--nw-line-strong)]',
      'font-sans text-sm leading-snug text-fg',
      'after:absolute after:inset-y-(--nw-cut) after:start-0 after:w-[3px] after:bg-(--_ink) after:glow-sm [--nw-glow-color:var(--_ink)]',
      'outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring',
      'data-[state=closed]:animate-fade-out',
      'group-data-[position=top-right]/toaster:data-[state=open]:animate-slide-in-from-right group-data-[position=bottom-right]/toaster:data-[state=open]:animate-slide-in-from-right',
      'group-data-[position=top-left]/toaster:data-[state=open]:animate-slide-in-from-left group-data-[position=bottom-left]/toaster:data-[state=open]:animate-slide-in-from-left',
      'group-data-[position=top-center]/toaster:data-[state=open]:animate-slide-in-from-top group-data-[position=bottom-center]/toaster:data-[state=open]:animate-slide-in-from-bottom',
      'data-[swipe=move]:translate-x-(--reka-toast-swipe-move-x) data-[swipe=move]:translate-y-(--reka-toast-swipe-move-y) data-[swipe=move]:transition-none',
      'data-[swipe=cancel]:translate-x-0 data-[swipe=cancel]:translate-y-0 data-[swipe=cancel]:transition-[translate] data-[swipe=cancel]:duration-(--nw-duration-base) data-[swipe=cancel]:ease-out',
      'data-[swipe=end]:translate-x-(--reka-toast-swipe-end-x) data-[swipe=end]:translate-y-(--reka-toast-swipe-end-y)',
      'motion-reduce:animate-none motion-reduce:transition-none',
    ],
    icon: 'mt-px size-5 shrink-0 text-(--_ink) drop-shadow-[0_0_6px_currentColor]',
    content: 'grid min-w-0 flex-1 gap-1',
    title: 'font-display text-sm font-semibold tracking-tight text-fg',
    description: 'text-sm text-fg-muted',
    action: [
      'inline-flex h-8 shrink-0 cursor-pointer items-center justify-center self-center rounded-sm border border-line-strong px-3 text-sm font-semibold whitespace-nowrap text-fg',
      'transition-colors duration-150 ease-standard hover:border-primary hover:bg-panel-hover active:bg-panel-active motion-reduce:transition-none',
      focus,
    ],
    close: `-me-1 -mt-1 size-7 [&_svg]:size-3.5 ${dismissButton}`,
  },
  variants: {
    intent: byIntent((intent) => ({ root: intents[intent], icon: intents[intent] })),
    variant: {
      solid: { root: '[--nw-fill:var(--nw-panel)]' },
      glass: { root: '[--nw-fill:var(--nw-glass)] backdrop-blur-md' },
    },
    position: {
      'top-right': { viewport: 'top-4 right-4 flex-col-reverse' },
      'top-left': { viewport: 'top-4 left-4 flex-col-reverse' },
      'top-center': { viewport: 'top-4 left-1/2 -translate-x-1/2 flex-col-reverse' },
      'bottom-right': { viewport: 'right-4 bottom-4' },
      'bottom-left': { viewport: 'bottom-4 left-4' },
      'bottom-center': { viewport: 'bottom-4 left-1/2 -translate-x-1/2' },
    },
  },
  defaultVariants: { intent: 'primary', variant: 'solid', position: 'bottom-right' },
})

export type ToastVariants = VariantProps<typeof toast>
