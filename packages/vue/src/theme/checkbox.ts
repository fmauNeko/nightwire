import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/index.js'
import { choice } from './forms-shared.js'

/** Chamfered box: the cut edge takes the intent ink when hovered, checked or mixed. */
export const checkbox = tv({
  extend: choice,
  base: 'cut inline-grid place-content-center [--nw-cut:0.3125rem] [--nw-edge:var(--nw-line-bright)] [--nw-fill:var(--nw-canvas-subtle)] hover:[--nw-edge:var(--_ink)] data-[state=checked]:glow-sm data-[state=checked]:[--nw-edge:var(--_ink)] data-[state=checked]:[--nw-fill:var(--_ink)] data-[state=indeterminate]:[--nw-edge:var(--_ink)] data-[state=indeterminate]:[--nw-fill:var(--_ink)] aria-invalid:[--nw-edge:var(--nw-danger)] [&_svg]:size-3.5 [&_svg]:stroke-3',
  variants: { size: { sm: 'size-4', md: 'size-4.5', lg: 'size-5.5' } },
  defaultVariants: { size: 'md' },
})

export const checkboxGroup = tv({
  base: 'flex flex-col gap-3',
  variants: { orientation: { horizontal: 'flex-row flex-wrap gap-x-5', vertical: 'flex-col' } },
})

/** Inline control with its own label, used by NwCheckbox and NwSwitch when given a label prop. */
export const choiceLabel = {
  root: 'inline-flex min-h-8 items-center gap-2.5',
  label:
    'cursor-pointer text-sm text-fg peer-data-disabled:cursor-not-allowed peer-data-disabled:text-fg-disabled',
} as const

export type CheckboxVariants = VariantProps<typeof checkbox>
