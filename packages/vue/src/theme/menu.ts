import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/tv.js'
import { floatingGlass, floatingSurface } from './overlays.js'

/*
 * Menu panel and items shared by NwDropdownMenu, NwContextMenu and NwMenubar. A highlighted item
 * gets the primary soft fill and a primary rail on its inline-start edge, driven by Reka's
 * data-highlighted (and data-state=open on sub triggers). Menus portal on the popover layer.
 */
export const menu = tv({
  slots: {
    content: [
      floatingSurface,
      'max-h-(--reka-popper-available-height) min-w-48 max-w-[min(20rem,calc(100vw-2rem))] overflow-x-hidden overflow-y-auto p-1 leading-snug',
    ],
    item: [
      'relative flex min-h-8 w-full cursor-pointer items-center gap-2 rounded-xs px-3 py-1 text-start text-fg-muted outline-none select-none',
      'transition-colors duration-75 ease-standard motion-reduce:transition-none',
      'data-highlighted:bg-primary-soft data-highlighted:text-fg data-highlighted:shadow-[inset_2px_0_0_var(--nw-primary)] rtl:data-highlighted:shadow-[inset_-2px_0_0_var(--nw-primary)]',
      'data-[state=open]:bg-primary-soft data-[state=open]:text-fg',
      'data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:text-fg-disabled',
      '[&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-fg-faint data-highlighted:[&>svg]:text-primary',
    ],
    indicator:
      'pointer-events-none absolute start-2 flex size-4 items-center justify-center text-primary [&_svg]:size-3.5 [&_svg]:stroke-3',
    radioDot: 'size-2 rotate-45 bg-primary glow-sm',
    label:
      'px-3 pt-2 pb-1 font-mono text-2xs font-medium tracking-widest text-fg-muted uppercase select-none',
    separator: 'my-1 h-px bg-line',
    group: 'flex flex-col',
    subIcon: 'ms-auto opacity-70 rtl:rotate-180',
    shortcut: 'ms-auto ps-3 font-mono text-xs tracking-wide text-fg-muted',
  },
  variants: {
    intent: {
      default: {},
      danger: {
        item: 'text-danger data-highlighted:bg-danger-soft data-highlighted:text-danger data-highlighted:shadow-[inset_2px_0_0_var(--nw-danger)] rtl:data-highlighted:shadow-[inset_-2px_0_0_var(--nw-danger)] [&>svg]:text-danger data-highlighted:[&>svg]:text-danger',
      },
    },
    inset: {
      true: { item: 'ps-8', label: 'ps-8' },
      false: {},
    },
    variant: {
      solid: {},
      glass: { content: floatingGlass },
    },
  },
  defaultVariants: { intent: 'default', inset: false, variant: 'solid' },
})

export type MenuVariants = VariantProps<typeof menu>
