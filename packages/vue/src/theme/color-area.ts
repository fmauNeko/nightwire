import { tv } from '../utils/index.js'
import { colorThumb } from './color-shared.js'

/** Saturation/brightness plane with a draggable handle over the channel gradient. */
export const colorArea = tv({
  slots: {
    root: 'w-full min-w-0 data-disabled:cursor-not-allowed data-disabled:opacity-55',
    area: 'relative h-48 w-full touch-none rounded-md border border-line-strong',
    thumb: colorThumb,
  },
})
