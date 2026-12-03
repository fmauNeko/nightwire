import { tv } from '../utils/index.js'
import { colorThumb } from './color-shared.js'

/**
 * Channel rail. Reka paints the channel gradient as an inline `background`, so the track must not
 * carry a background class of its own.
 */
export const colorSlider = tv({
  slots: {
    root: 'relative flex h-10 w-full touch-none select-none items-center data-[orientation=vertical]:h-40 data-[orientation=vertical]:w-10 data-[orientation=vertical]:flex-col data-disabled:cursor-not-allowed data-disabled:opacity-55',
    track:
      'relative block h-1.5 w-full grow rounded-full border border-line data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5',
    thumb: colorThumb,
  },
})
