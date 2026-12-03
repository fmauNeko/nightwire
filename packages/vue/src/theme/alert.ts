import { tv } from '../utils/tv.js'
import { focus } from './shared.js'

/** Layout of NwAlert; its paint comes from the shared intent surface. */
export const alert = tv({
  slots: {
    base: 'relative flex items-start gap-3 text-sm leading-normal',
    icon: 'mt-0.5 size-5 shrink-0 text-(color:--_ink) [filter:drop-shadow(0_0_4px_color-mix(in_oklab,var(--_ink)_calc(60%*var(--nw-glow-strength)),transparent))]',
    content: 'flex min-w-0 flex-1 flex-col gap-1',
    dismiss: `-my-1 -me-1.5 inline-grid size-7 shrink-0 cursor-pointer place-items-center rounded-sm opacity-75 hover:bg-panel-hover hover:opacity-100 focus-visible:opacity-100 ${focus} [&>svg]:size-4`,
  },
  variants: {
    variant: {
      solid: { icon: 'text-current [filter:none]' },
      soft: {},
      outline: {},
      ghost: {},
      link: {},
    },
  },
})

export const alertTitle = tv({
  base: 'm-0 font-display font-semibold leading-snug tracking-tight text-(color:--_tint) in-data-[variant=solid]:text-inherit',
})

export const alertDescription = tv({
  base: 'm-0 text-fg-muted in-data-[variant=solid]:text-inherit in-data-[variant=solid]:opacity-90 [&_a]:font-medium [&_a]:text-inherit [&_a]:underline [&_a]:underline-offset-[0.15em]',
})
