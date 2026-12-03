import { tv } from '../utils/index.js'
import { focus } from './shared.js'
import { navDisabled } from './navigation.js'

export const navigationMenu = tv({
  slots: {
    root: 'relative z-10 text-sm text-fg',
    list: 'relative flex flex-wrap items-center gap-1 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch',
    item: 'relative',
    trigger: `group/nav-trigger inline-flex min-h-9 items-center gap-2 rounded-sm px-3 py-1 font-display text-sm font-semibold text-fg-muted transition-colors hover:bg-primary-soft hover:text-fg data-[state=open]:bg-primary-soft data-[state=open]:text-fg motion-reduce:transition-none ${focus} ${navDisabled}`,
    icon: 'size-3 shrink-0 transition-transform group-data-[state=open]/nav-trigger:rotate-180 motion-reduce:transition-none',
    content:
      'cut start-0 top-full grid w-max max-w-[calc(100vw-2rem)] min-w-52 gap-0.5 p-1.5 text-sm text-fg [--nw-edge:var(--nw-line-strong)] [--nw-fill:var(--nw-panel)] data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in motion-reduce:animate-none',
    link: `flex min-h-9 items-center gap-2 rounded-sm px-3 py-1 text-fg-muted no-underline transition-colors hover:bg-panel-hover hover:text-fg data-active:bg-primary-soft data-active:text-fg data-active:font-semibold motion-reduce:transition-none ${focus}`,
    indicator:
      'pointer-events-none absolute top-full left-0 z-10 flex h-2 w-(--reka-navigation-menu-indicator-size) translate-x-(--reka-navigation-menu-indicator-position) items-end transition-[width,transform] duration-200 data-[state=hidden]:animate-fade-out data-[state=visible]:animate-fade-in motion-reduce:animate-none motion-reduce:transition-none',
    bar: 'h-0.5 w-full bg-wire glow-sm',
    viewport:
      'absolute start-[var(--reka-navigation-menu-viewport-left,0px)] top-full mt-2 h-(--reka-navigation-menu-viewport-height) w-(--reka-navigation-menu-viewport-width) max-w-[calc(100vw-2rem)] drop-shadow-lg transition-[width,height] duration-200 data-[state=closed]:animate-zoom-out data-[state=open]:animate-zoom-in motion-reduce:animate-none motion-reduce:transition-none [&>*]:absolute [&>*]:top-0 [&>*]:start-0',
    sub: 'relative',
  },
})
