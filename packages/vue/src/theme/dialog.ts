import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/tv.js'
import {
  modalChamfer,
  modalHeaderCloseGap,
  modalOverlay,
  modalParts,
  modalSurface,
} from './overlays.js'

/** Centered modal panel with cut corners and a wire hairline along its top edge. */
export const dialog = tv({
  slots: {
    overlay: modalOverlay,
    content: [
      modalSurface,
      modalChamfer,
      'fixed inset-0 m-auto h-fit max-h-[calc(100dvh-4rem)] w-[calc(100%-2rem)]',
      'after:inset-x-0 after:top-0 after:h-px',
      'data-[state=open]:animate-zoom-in data-[state=closed]:animate-zoom-out',
    ],
    header: [modalParts.header, modalHeaderCloseGap],
    title: modalParts.title,
    description: modalParts.description,
    body: modalParts.body,
    footer: modalParts.footer,
    close: modalParts.close,
  },
  variants: {
    size: {
      sm: {
        content:
          'max-w-sm [--nw-modal-px:calc(var(--nw-space-1)*5)] [--nw-modal-py:calc(var(--nw-space-1)*4)]',
      },
      md: { content: 'max-w-lg' },
      lg: { content: 'max-w-3xl' },
      xl: { content: 'max-w-5xl' },
      full: { content: 'h-dvh max-h-none w-full max-w-none [--nw-cut:0px]' },
    },
  },
  defaultVariants: { size: 'md' },
})

export type DialogVariants = VariantProps<typeof dialog>
