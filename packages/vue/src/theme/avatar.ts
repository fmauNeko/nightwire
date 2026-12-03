import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/tv.js'

export const avatar = tv({
  slots: {
    base: 'relative isolate inline-flex shrink-0 select-none items-center justify-center rounded-full bg-panel-active align-middle font-display font-semibold uppercase tracking-tight text-fg after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-line-strong after:content-[""]',
    image: 'absolute inset-0 z-1 size-full rounded-[inherit] object-cover',
    fallback:
      'inline-flex size-full items-center justify-center rounded-[inherit] bg-[linear-gradient(135deg,color-mix(in_oklab,var(--nw-primary)_30%,var(--nw-panel-active)),color-mix(in_oklab,var(--nw-secondary)_30%,var(--nw-panel-active)))] leading-none [&>svg]:size-[55%] [&>svg]:text-fg-muted',
    status:
      'absolute end-0 bottom-0 z-2 size-[30%] min-h-2 min-w-2 rotate-45 rounded-[1px] border-2 border-canvas [--nw-glow-color:currentColor] glow-sm',
    group:
      'isolate inline-flex items-center [&>*]:shadow-[0_0_0_2px_var(--nw-canvas)] [&>*:hover]:z-1 [&>*:not(:first-child)]:-ms-2.5',
    count: 'bg-panel font-mono tracking-normal normal-case text-fg-muted',
  },
  variants: {
    size: {
      xs: { base: 'size-6 text-2xs' },
      sm: { base: 'size-8 text-xs' },
      md: { base: 'size-10 text-sm' },
      lg: { base: 'size-12 text-base' },
      xl: { base: 'size-16 text-xl' },
      '2xl': { base: 'size-20 text-2xl' },
    },
    square: {
      true: {
        base: 'rounded-none [--nw-cut:calc(var(--spacing)*2)] [clip-path:var(--nw-cut-path)] after:hidden',
      },
    },
    tone: {
      online: { status: 'bg-success text-success' },
      away: { status: 'bg-warning text-warning' },
      busy: { status: 'bg-danger text-danger' },
      offline: { status: 'bg-fg-faint text-fg-faint shadow-none' },
    },
  },
  defaultVariants: { size: 'md' },
})

export type NwAvatarSize = NonNullable<VariantProps<typeof avatar>['size']>
