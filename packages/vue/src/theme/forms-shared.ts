import { tv } from '../utils/index.js'
import { focus, intents } from './shared.js'

/** Grows the pointer target of a control drawn smaller than 24px to at least 24px. */
export const hitArea = 'after:absolute after:inset-[min(0px,calc((100%_-_1.5rem)/2))]'

/** Intent ink, keyboard focus and disabled state shared by checkbox, radio and switch. */
export const choice = tv({
  base: [
    'peer relative shrink-0 cursor-pointer text-(color:--_on) [--nw-glow-color:var(--_ink)] data-disabled:cursor-not-allowed data-disabled:opacity-55 data-disabled:filter-none data-disabled:shadow-none motion-safe:transition-[background-color,border-color,box-shadow,filter]',
    hitArea,
    focus,
  ],
  variants: { intent: intents },
  defaultVariants: { intent: 'primary' },
})

/** Small square icon button that removes a tag or clears a tag list. */
export const removeButton = [
  'inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-xs text-fg-muted hover:bg-danger-soft hover:text-danger disabled:cursor-not-allowed disabled:opacity-55 data-disabled:cursor-not-allowed data-disabled:opacity-55 [&_svg]:size-3.5',
  focus,
].join(' ')

/** Text action next to an inline editor or a stepper: edit, submit, cancel, increment. */
export const quietButton = [
  'inline-flex min-h-8 cursor-pointer items-center justify-center gap-1 rounded-sm px-3 text-sm font-semibold text-fg-muted hover:bg-panel-hover hover:text-fg active:bg-panel-active disabled:cursor-not-allowed disabled:opacity-55',
  focus,
].join(' ')
