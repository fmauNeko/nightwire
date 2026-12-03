import { tv } from '../utils/index.js'

export const label = tv({
  base: 'inline-flex items-center gap-1 font-sans text-sm leading-snug font-semibold text-fg data-disabled:text-fg-disabled data-invalid:text-[color:color-mix(in_oklab,var(--nw-danger)_var(--nw-soft-ink),var(--nw-fg))]',
})

/** Required marker after a field label. */
export const labelRequired = 'text-primary text-glow'
