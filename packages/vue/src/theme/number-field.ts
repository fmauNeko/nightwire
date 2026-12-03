import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/index.js'
import { quietButton } from './forms-shared.js'
import { input } from './input.js'

export const numberField = tv({
  base: 'flex min-w-0 items-stretch [&>:first-child]:rounded-s-md [&>:last-child]:rounded-e-md [&>:not(:first-child)]:-ms-px',
})

export const numberFieldInput = tv({
  extend: input,
  base: 'relative rounded-none text-center font-mono tabular-nums focus-visible:z-10',
})

export const numberFieldButton = tv({
  base: [
    quietButton,
    'min-h-0 min-w-9 rounded-none border border-line-strong bg-panel px-2 hover:text-primary focus-visible:z-10 [&_svg]:size-4',
  ],
})

export type NumberFieldVariants = VariantProps<typeof numberFieldInput>
