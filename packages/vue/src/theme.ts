import { cn } from '@nightwire/tailwind/merge'
import { tv } from 'tailwind-variants'

export type NwIntent =
  'primary' | 'secondary' | 'tertiary' | 'neutral' | 'info' | 'success' | 'warning' | 'danger'
export type NwVariant = 'solid' | 'soft' | 'outline' | 'ghost' | 'link'
export type NwSize = 'xs' | 'sm' | 'md' | 'lg'
export type NwGlow = 'sm' | 'md' | 'lg'
export interface NwAppearance {
  readonly intent?: NwIntent
  readonly variant?: NwVariant
  readonly size?: NwSize
  readonly cut?: boolean
  readonly wire?: boolean
  readonly glow?: NwGlow
}

const intents = {
  primary:
    '[--_ink:var(--nw-primary)] [--_on:var(--nw-on-primary)] [--_soft:var(--nw-primary-soft)]',
  secondary:
    '[--_ink:var(--nw-secondary)] [--_on:var(--nw-on-secondary)] [--_soft:var(--nw-secondary-soft)]',
  tertiary:
    '[--_ink:var(--nw-tertiary)] [--_on:var(--nw-on-tertiary)] [--_soft:var(--nw-tertiary-soft)]',
  neutral: '[--_ink:var(--nw-fg)] [--_on:var(--nw-canvas)] [--_soft:var(--nw-panel)]',
  info: '[--_ink:var(--nw-info)] [--_on:var(--nw-on-info)] [--_soft:var(--nw-info-soft)]',
  success:
    '[--_ink:var(--nw-success)] [--_on:var(--nw-on-success)] [--_soft:var(--nw-success-soft)]',
  warning:
    '[--_ink:var(--nw-warning)] [--_on:var(--nw-on-warning)] [--_soft:var(--nw-warning-soft)]',
  danger: '[--_ink:var(--nw-danger)] [--_on:var(--nw-on-danger)] [--_soft:var(--nw-danger-soft)]',
} as const

const paint = {
  solid: '[--_fill:var(--_ink)] [--_label:var(--_on)] [--_edge:transparent]',
  soft: '[--_fill:var(--_soft)] [--_label:var(--_tint)] [--_edge:transparent]',
  outline: '[--_fill:transparent] [--_label:var(--_tint)] [--_edge:var(--nw-line-strong)]',
  ghost: '[--_fill:transparent] [--_label:var(--_tint)] [--_edge:transparent]',
  link: '[--_fill:transparent] [--_label:var(--_tint)] [--_edge:transparent] underline underline-offset-3',
} as const

export const focus =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
export const interactive = `${focus} cursor-pointer disabled:cursor-not-allowed disabled:opacity-55 data-disabled:pointer-events-none data-disabled:opacity-55`

const face = tv(
  {
    base: 'border border-(color:--_edge) bg-(color:--_fill) text-(color:--_label) [--_tint:color-mix(in_oklab,var(--_ink)_var(--nw-soft-ink,100%),var(--nw-fg))] [--nw-edge:var(--_edge)] [--nw-fill:var(--_fill)] [--nw-glow-color:var(--_ink)]',
    variants: {
      intent: intents,
      variant: paint,
      cut: { true: 'cut' },
      wire: { true: 'wire' },
      glow: { sm: 'glow-sm', md: 'glow-md', lg: 'glow-lg' },
    },
    compoundVariants: [
      {
        wire: true,
        variant: ['soft', 'outline', 'ghost', 'link'],
        class: '[--nw-fill:color-mix(in_oklab,var(--_fill),var(--nw-panel))]',
      },
    ],
    defaultVariants: { intent: 'neutral', variant: 'soft' },
  },
  { twMerge: false },
)

const sizes = {
  xs: 'min-h-7 min-w-7 gap-1 px-2 text-xs',
  sm: 'min-h-8 min-w-8 gap-2 px-3 text-sm',
  md: 'min-h-10 min-w-10 gap-2 px-4 text-sm',
  lg: 'min-h-12 min-w-12 gap-3 px-5 text-base',
} as const

const control = tv(
  {
    base: `relative inline-flex items-center justify-center rounded-md py-1 font-semibold ${interactive} not-disabled:hover:[--_fill:color-mix(in_oklab,var(--_ink)_22%,var(--nw-panel))] not-disabled:active:opacity-80`,
    variants: {
      size: sizes,
      icon: { true: 'aspect-square px-0' },
    },
    defaultVariants: { size: 'md' },
  },
  { twMerge: false },
)

export function buttonStyle(appearance: NwAppearance & { readonly icon?: boolean }) {
  const { variant = 'solid', intent = 'primary' } = appearance
  return cn(
    control(appearance),
    face({ ...appearance, variant, intent }),
    variant === 'solid' &&
      'not-disabled:hover:[--_fill:color-mix(in_oklab,var(--_ink)_85%,var(--nw-fg))]',
  )
}

const surface = tv({
  base: 'rounded-md',
  variants: {
    size: { xs: 'p-2 text-xs', sm: 'p-3 text-sm', md: 'p-4', lg: 'p-6' },
  },
  defaultVariants: { size: 'md' },
})

export function surfaceStyle(appearance: NwAppearance) {
  return cn(surface(appearance), face(appearance))
}

const tag = tv({
  base: 'inline-flex max-w-full items-center gap-1 rounded-full font-semibold',
  variants: {
    size: {
      xs: 'px-2 text-2xs',
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-3 py-1 text-sm',
      lg: 'px-4 py-1 text-base',
    },
  },
  defaultVariants: { size: 'sm' },
})

export function tagStyle(appearance: NwAppearance) {
  return cn(tag(appearance), face(appearance))
}

export const entry = tv({
  base: `w-full min-w-0 rounded-md border border-line-strong bg-canvas text-fg placeholder:text-fg-muted aria-invalid:border-danger ${interactive}`,
  variants: { size: sizes },
  defaultVariants: { size: 'md' },
})

export const panel =
  'z-(--nw-z-popover) max-w-[calc(100dvw-2rem)] rounded-md border border-line-strong bg-panel p-2 text-fg shadow-md'
export const option = `flex min-h-8 cursor-pointer items-center justify-between gap-3 rounded-sm px-2 text-sm data-highlighted:bg-panel-active data-highlighted:text-fg ${interactive}`
export const overlay = 'fixed inset-0 z-(--nw-z-overlay) bg-backdrop'
