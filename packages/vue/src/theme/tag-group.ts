import { tv } from '../utils/index.js'
import { removeButton } from './forms-shared.js'
import { focus } from './shared.js'

/** Chamfered selectable tags; selection lights the edge and fills the face with the soft primary. */
export const tagGroup = tv({
  slots: {
    root: 'flex min-w-0 flex-wrap gap-2',
    item: [
      'cut inline-flex min-h-8 max-w-full cursor-pointer items-center gap-1 ps-2.5 pe-1 text-sm text-fg [--nw-cut:0.5rem] [--nw-edge:var(--nw-line-strong)] [--nw-fill:var(--nw-panel)] hover:[--nw-fill:var(--nw-panel-hover)] data-disabled:cursor-not-allowed data-disabled:opacity-55 data-[state=checked]:glow-sm data-[state=checked]:[--nw-edge:var(--nw-primary)] data-[state=checked]:[--nw-fill:var(--nw-primary-soft)]',
      focus,
    ],
    text: 'truncate',
    delete: removeButton,
  },
})
