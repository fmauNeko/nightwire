import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/tv.js'
import { byIntent, modalChamfer, modalOverlay, modalParts, modalSurface } from './overlays.js'
import { intents, interactive, sizes } from './shared.js'

/*
 * An alert dialog is the dialog panel without a close button: the user must pick an action. The
 * intent sets the ink of the top hairline (the wire gradient for primary) and of the solid action.
 */
const button = `inline-flex items-center justify-center rounded-md font-semibold whitespace-nowrap select-none transition-colors duration-150 ease-standard motion-reduce:transition-none [&_svg]:size-4 ${sizes.md} ${interactive}`

export const alertDialog = tv({
  slots: {
    overlay: modalOverlay,
    content: [
      modalSurface,
      modalChamfer,
      'fixed inset-0 m-auto h-fit max-h-[calc(100dvh-4rem)] w-[calc(100%-2rem)]',
      'after:inset-x-0 after:top-0 after:h-px [--nw-glow-color:var(--_ink)]',
      'data-[state=open]:animate-zoom-in data-[state=closed]:animate-zoom-out',
    ],
    header: [modalParts.header, 'gap-2'],
    title: modalParts.title,
    description: modalParts.description,
    footer: modalParts.footer,
    action: [
      button,
      'bg-(--_ink) text-(--_on) hover:bg-[color-mix(in_oklab,var(--_ink)_85%,var(--nw-fg))] hover:glow-sm [--nw-glow-color:var(--_ink)]',
    ],
    cancel: [button, 'bg-transparent text-fg hover:bg-panel-hover active:bg-panel-active'],
  },
  variants: {
    size: {
      sm: {
        content:
          'max-w-sm [--nw-modal-px:calc(var(--nw-space-1)*5)] [--nw-modal-py:calc(var(--nw-space-1)*4)]',
      },
      md: { content: 'max-w-lg' },
      lg: { content: 'max-w-3xl' },
    },
    intent: byIntent((intent) => ({
      content: [intents[intent], intent === 'primary' ? '' : 'after:bg-none after:bg-(--_ink)'],
      action: intents[intent],
    })),
  },
  defaultVariants: { size: 'sm', intent: 'primary' },
})

export type AlertDialogVariants = VariantProps<typeof alertDialog>
