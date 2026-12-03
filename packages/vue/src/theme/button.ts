import type { NwAppearance } from '../types.js'
import { cn, tv } from '../utils/index.js'
import { iconButton } from './icon-button.js'
import { face, interactive, sizes } from './shared.js'

const control = tv(
  {
    base: `relative inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap rounded-md py-1 font-semibold no-underline ${interactive} aria-disabled:pointer-events-none aria-disabled:opacity-55 not-disabled:hover:[--_fill:color-mix(in_oklab,var(--_ink)_18%,var(--nw-panel))] not-disabled:hover:glow-sm not-disabled:active:opacity-80 [&_svg]:shrink-0`,
    variants: {
      size: sizes,
      icon: { true: iconButton },
      block: { true: 'flex w-full' },
    },
    compoundVariants: [
      { icon: true, size: 'xs', class: 'size-7' },
      { icon: true, size: 'sm', class: 'size-8' },
      { icon: true, size: 'md', class: 'size-10' },
      { icon: true, size: 'lg', class: 'size-12' },
    ],
    defaultVariants: { size: 'md' },
  },
  { twMerge: false },
)

/** Interactive button face for actions, toolbar buttons and overlay triggers. */
export function buttonStyle(
  appearance: NwAppearance & { readonly icon?: boolean; readonly block?: boolean },
) {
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
  label: 'inline-flex items-center justify-center gap-[inherit]',
  spinner: 'pointer-events-none absolute inset-0 m-auto flex items-center justify-center',
  loading: 'opacity-0',
} as const
