import { focus } from './shared.js'

/** Footprints shared by sized navigation parts (tabs, pagination). */
export type NavigationSize = 'sm' | 'md' | 'lg'

/** Keyboard focus for navigation controls: the shared ring plus a soft glow. */
export const navFocus = `${focus} focus-visible:glow-sm`
/** Hover and press wash for navigation rows and triggers. */
export const navRow =
  'transition-colors hover:bg-panel-hover hover:text-fg active:bg-panel-active motion-reduce:transition-none'
/** Disabled look for Reka parts, which set either the native attribute or data-disabled. */
export const navDisabled =
  'disabled:cursor-not-allowed disabled:text-fg-disabled data-disabled:cursor-not-allowed data-disabled:text-fg-disabled'
/** Inline-start glowing rail marking the current row (sidenav link, tree item). */
export const navRail =
  'before:absolute before:inset-y-1 before:start-0 before:w-0.5 before:bg-(color:--_ink) before:glow-sm before:[--nw-glow-color:var(--_ink)]'
