import type { NwAppearance } from '../types.js'
import { cn, tv } from '../utils/index.js'

/** Intent variables for semantic controls, indicators, and surfaces. */
export const intents = {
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

/** Opt-in Nightwire motif variants for paints and other recipes. */
export const motifs = {
  cut: { true: 'cut' },
  wire: { true: 'wire' },
  glow: { sm: 'glow-sm', md: 'glow-md', lg: 'glow-lg' },
} as const

const paint = {
  solid: '[--_fill:var(--_ink)] [--_label:var(--_on)] [--_edge:transparent]',
  soft: '[--_fill:var(--_soft)] [--_label:var(--_tint)] [--_edge:transparent]',
  outline: '[--_fill:transparent] [--_label:var(--_tint)] [--_edge:var(--nw-line-strong)]',
  ghost: '[--_fill:transparent] [--_label:var(--_tint)] [--_edge:transparent]',
  link: '[--_fill:transparent] [--_label:var(--_tint)] [--_edge:transparent] underline underline-offset-3',
} as const

/** Visible keyboard focus for interactive elements and focusable regions. */
export const focus =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
/** Focus, pointer, and disabled states shared by Reka and native controls. */
export const interactive = `${focus} cursor-pointer disabled:cursor-not-allowed disabled:opacity-55 data-disabled:pointer-events-none data-disabled:opacity-55`

/** Intent paint and motifs for action, surface, and tag variants. */
export const face = tv(
  {
    base: 'border border-(color:--_edge) bg-(color:--_fill) text-(color:--_label) [--_tint:color-mix(in_oklab,var(--_ink)_var(--nw-soft-ink,100%),var(--nw-fg))] [--nw-edge:var(--_edge)] [--nw-fill:var(--_fill)] [--nw-glow-color:var(--_ink)]',
    variants: {
      intent: intents,
      variant: paint,
      ...motifs,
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

/** Control footprints shared by buttons and input-like widgets. */
export const sizes = {
  xs: 'min-h-7 min-w-7 gap-1 px-2 text-xs',
  sm: 'min-h-8 min-w-8 gap-2 px-3 text-sm',
  md: 'min-h-10 min-w-10 gap-2 px-4 text-sm',
  lg: 'min-h-12 min-w-12 gap-3 px-5 text-base',
} as const

const surface = tv({
  base: 'rounded-md',
  variants: {
    size: { xs: 'p-2 text-xs', sm: 'p-3 text-sm', md: 'p-4', lg: 'p-6' },
  },
  defaultVariants: { size: 'md' },
})

/** Padded intent surface for alerts, cards, and toasts. */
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

/** Compact semantic tag for badges and chips. */
export function tagStyle(appearance: NwAppearance) {
  return cn(tag(appearance), face(appearance))
}

/** Input-like surface for fields and picker triggers. */
export const entry = tv({
  base: `w-full min-w-0 rounded-md border border-line-strong bg-canvas text-fg placeholder:text-fg-muted aria-invalid:border-danger ${interactive}`,
  variants: { size: sizes },
  defaultVariants: { size: 'md' },
})

/** Portalled surface for menus, popovers, and picker panels. */
export const panel =
  'z-(--nw-z-popover) max-w-[calc(100dvw-2rem)] rounded-md border border-line-strong bg-panel p-2 text-fg shadow-md'
/** Item row for dropdowns, context menus, menubars, select, combobox, and listbox. */
export const option = `flex min-h-8 cursor-pointer items-center justify-between gap-3 rounded-sm px-2 text-sm data-highlighted:bg-panel-active data-highlighted:text-fg ${interactive}`
/** Modal scrim for dialog and drawer overlays. */
export const overlay = 'fixed inset-0 z-(--nw-z-overlay) bg-backdrop'
