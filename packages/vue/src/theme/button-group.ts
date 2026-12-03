import { tv } from '../utils/tv.js'

/** Attached buttons: shared edges collapse and only the outer corners stay rounded. */
export const buttonGroup = tv({
  base: 'isolate inline-flex items-stretch align-middle [&>*]:relative [&>*:focus-visible]:z-10 [&>*:hover]:z-10',
  variants: {
    orientation: {
      horizontal:
        '[&>*:not(:first-child)]:-ms-px [&>*:not(:first-child)]:rounded-s-none [&>*:not(:last-child)]:rounded-e-none',
      vertical:
        'flex-col [&>*:not(:first-child)]:-mt-px [&>*:not(:first-child)]:rounded-t-none [&>*:not(:last-child)]:rounded-b-none',
    },
  },
  defaultVariants: { orientation: 'horizontal' },
})
