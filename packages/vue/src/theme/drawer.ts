import { tv } from '../utils/tv.js'
import { modalHeaderCloseGap, modalOverlay, modalParts, modalSurface } from './overlays.js'

/*
 * Reka sets data-swipe-direction on the content, so placement, hairline and motion are attribute
 * driven: down is a bottom sheet, up a top sheet, left and right are side panels. The drag offset
 * goes through the individual translate property so it never fights the enter and exit keyframes.
 */
const placement = [
  'data-[swipe-direction=down]:inset-x-0 data-[swipe-direction=down]:bottom-0 data-[swipe-direction=down]:max-h-[85dvh] data-[swipe-direction=down]:border-t',
  'data-[swipe-direction=down]:after:inset-x-0 data-[swipe-direction=down]:after:top-0 data-[swipe-direction=down]:after:h-px',
  'data-[swipe-direction=down]:translate-y-[calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px))]',
  'data-[swipe-direction=down]:data-[state=open]:animate-slide-in-from-bottom data-[swipe-direction=down]:data-[state=closed]:animate-slide-out-to-bottom',
  'data-[swipe-direction=up]:inset-x-0 data-[swipe-direction=up]:top-0 data-[swipe-direction=up]:max-h-[85dvh] data-[swipe-direction=up]:border-b',
  'data-[swipe-direction=up]:after:inset-x-0 data-[swipe-direction=up]:after:bottom-0 data-[swipe-direction=up]:after:h-px',
  'data-[swipe-direction=up]:translate-y-[calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px))]',
  'data-[swipe-direction=up]:data-[state=open]:animate-slide-in-from-top data-[swipe-direction=up]:data-[state=closed]:animate-slide-out-to-top',
  'data-[swipe-direction=left]:inset-y-0 data-[swipe-direction=left]:left-0 data-[swipe-direction=left]:h-dvh data-[swipe-direction=left]:w-[min(26rem,100%)] data-[swipe-direction=left]:border-r',
  'data-[swipe-direction=left]:after:inset-y-0 data-[swipe-direction=left]:after:right-0 data-[swipe-direction=left]:after:w-px',
  'data-[swipe-direction=left]:translate-x-[calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-x,0px))]',
  'data-[swipe-direction=left]:data-[state=open]:animate-slide-in-from-left data-[swipe-direction=left]:data-[state=closed]:animate-slide-out-to-left',
  'data-[swipe-direction=right]:inset-y-0 data-[swipe-direction=right]:right-0 data-[swipe-direction=right]:h-dvh data-[swipe-direction=right]:w-[min(26rem,100%)] data-[swipe-direction=right]:border-l',
  'data-[swipe-direction=right]:after:inset-y-0 data-[swipe-direction=right]:after:left-0 data-[swipe-direction=right]:after:w-px',
  'data-[swipe-direction=right]:translate-x-[calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-x,0px))]',
  'data-[swipe-direction=right]:data-[state=open]:animate-slide-in-from-right data-[swipe-direction=right]:data-[state=closed]:animate-slide-out-to-right',
].join(' ')

export const drawer = tv({
  slots: {
    overlay: modalOverlay,
    content: [
      modalSurface,
      'group/drawer fixed border-line-strong transition-[translate] duration-(--nw-duration-base) ease-out data-swiping:transition-none data-swiping:select-none',
      placement,
    ],
    handle: [
      'mx-auto my-3 h-1.5 w-12 shrink-0 bg-line-strong [clip-path:polygon(0.25rem_0,100%_0,calc(100%-0.25rem)_100%,0_100%)] transition-colors duration-150 group-hover/drawer:bg-primary motion-reduce:transition-none',
      'group-data-[swipe-direction=up]/drawer:order-last',
      'group-data-[swipe-direction=left]/drawer:absolute group-data-[swipe-direction=left]/drawer:inset-y-0 group-data-[swipe-direction=left]/drawer:right-2 group-data-[swipe-direction=left]/drawer:my-auto group-data-[swipe-direction=left]/drawer:h-12 group-data-[swipe-direction=left]/drawer:w-1.5',
      'group-data-[swipe-direction=right]/drawer:absolute group-data-[swipe-direction=right]/drawer:inset-y-0 group-data-[swipe-direction=right]/drawer:left-2 group-data-[swipe-direction=right]/drawer:my-auto group-data-[swipe-direction=right]/drawer:h-12 group-data-[swipe-direction=right]/drawer:w-1.5',
    ],
    header: [
      modalParts.header,
      modalHeaderCloseGap,
      'group-data-[swipe-direction=down]/drawer:pt-1',
    ],
    title: modalParts.title,
    description: modalParts.description,
    body: modalParts.body,
    footer: modalParts.footer,
    close: modalParts.close,
  },
})
