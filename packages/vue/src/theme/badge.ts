import type { AccentName } from '@nightwire/palette'
import type { NwAppearance } from '../types.js'
import { cn } from '../utils/cn.js'
import { accents } from './actions-shared.js'
import { tagStyle } from './shared.js'

const dotMark =
  "before:size-1.5 before:shrink-0 before:rotate-45 before:bg-current before:content-['']"
const dotGlow =
  'before:shadow-[0_0_6px_color-mix(in_oklab,currentColor_calc(80%*var(--nw-glow-strength)),transparent)]'

/** Semantic pill on NwBadge; an accent replaces the intent and a dot adds a diamond marker. */
export function badgeStyle(
  appearance: NwAppearance & { readonly accent?: AccentName; readonly dot?: boolean },
) {
  const { accent, dot, ...rest } = appearance
  return cn(
    'whitespace-nowrap',
    tagStyle(rest),
    accent && accents[accent],
    dot && dotMark,
    dot && rest.variant !== 'solid' && dotGlow,
  )
}
