import type { Palette } from '../scripts/gate.ts'
import { palette } from '../src/palette.ts'

const copiedBase = '#1e1e2e'

export const badPalette = {
  ...palette,
  nocturne: {
    ...palette.nocturne,
    base: copiedBase,
    text: copiedBase,
    subtext1: copiedBase,
    subtext0: copiedBase,
    overlay2: copiedBase,
    overlay1: copiedBase,
    overlay0: copiedBase,
    indigo: palette.nocturne.crust,
    flux: palette.nocturne.iris,
  },
} satisfies Palette
