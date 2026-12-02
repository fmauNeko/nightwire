import type { NwAppearance } from '../types.js'
import { cn, tv } from '../utils/index.js'
import { iconButton } from './icon-button.js'
import { face, interactive, sizes } from './shared.js'

const control = tv(
  {
    base: `relative inline-flex items-center justify-center rounded-md py-1 font-semibold ${interactive} not-disabled:hover:[--_fill:color-mix(in_oklab,var(--_ink)_22%,var(--nw-panel))] not-disabled:active:opacity-80`,
    variants: {
      size: sizes,
      icon: { true: iconButton },
    },
    defaultVariants: { size: 'md' },
  },
  { twMerge: false },
)

/** Interactive button face for actions and overlay triggers. */
export function buttonStyle(appearance: NwAppearance & { readonly icon?: boolean }) {
  const { variant = 'solid', intent = 'primary' } = appearance
  return cn(
    control(appearance),
    face({ ...appearance, variant, intent }),
    variant === 'solid' &&
      'not-disabled:hover:[--_fill:color-mix(in_oklab,var(--_ink)_85%,var(--nw-fg))]',
  )
}

/** Slot classes for NwButton. */
export const buttonSlots = {
  label: 'inline-flex items-center gap-[inherit]',
  spinner: 'pointer-events-none absolute inset-0 m-auto size-4 motion-safe:animate-spin',
  loading: 'opacity-0',
} as const
