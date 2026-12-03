import type { AccentName } from '@nightwire/palette'
import { intents } from './shared.js'

/** Intent variables for indicators and status surfaces, where neutral reads as the muted foreground. */
export const tones = {
  ...intents,
  neutral: '[--_ink:var(--nw-fg-muted)] [--_on:var(--nw-canvas)] [--_soft:var(--nw-panel)]',
} as const

/** The 12 palette accents as the same ink, on-ink and soft fill variables `intents` sets. */
export const accents = {
  indigo:
    '[--_ink:var(--nw-indigo)] [--_on:var(--nw-on-accent)] [--_soft:color-mix(in_oklab,var(--nw-indigo)_16%,transparent)]',
  iris: '[--_ink:var(--nw-iris)] [--_on:var(--nw-on-accent)] [--_soft:color-mix(in_oklab,var(--nw-iris)_16%,transparent)]',
  flux: '[--_ink:var(--nw-flux)] [--_on:var(--nw-on-accent)] [--_soft:color-mix(in_oklab,var(--nw-flux)_16%,transparent)]',
  synth:
    '[--_ink:var(--nw-synth)] [--_on:var(--nw-on-accent)] [--_soft:color-mix(in_oklab,var(--nw-synth)_16%,transparent)]',
  alarm:
    '[--_ink:var(--nw-alarm)] [--_on:var(--nw-on-accent)] [--_soft:color-mix(in_oklab,var(--nw-alarm)_16%,transparent)]',
  flare:
    '[--_ink:var(--nw-flare)] [--_on:var(--nw-on-accent)] [--_soft:color-mix(in_oklab,var(--nw-flare)_16%,transparent)]',
  volt: '[--_ink:var(--nw-volt)] [--_on:var(--nw-on-accent)] [--_soft:color-mix(in_oklab,var(--nw-volt)_16%,transparent)]',
  matrix:
    '[--_ink:var(--nw-matrix)] [--_on:var(--nw-on-accent)] [--_soft:color-mix(in_oklab,var(--nw-matrix)_16%,transparent)]',
  circuit:
    '[--_ink:var(--nw-circuit)] [--_on:var(--nw-on-accent)] [--_soft:color-mix(in_oklab,var(--nw-circuit)_16%,transparent)]',
  ice: '[--_ink:var(--nw-ice)] [--_on:var(--nw-on-accent)] [--_soft:color-mix(in_oklab,var(--nw-ice)_16%,transparent)]',
  arc: '[--_ink:var(--nw-arc)] [--_on:var(--nw-on-accent)] [--_soft:color-mix(in_oklab,var(--nw-arc)_16%,transparent)]',
  steel:
    '[--_ink:var(--nw-steel)] [--_on:var(--nw-on-accent)] [--_soft:color-mix(in_oklab,var(--nw-steel)_16%,transparent)]',
} as const satisfies Record<AccentName, string>

/** Text that stays readable over a soft fill: the ink pulled toward the foreground by --nw-soft-ink. */
export const softInk =
  'text-[color:color-mix(in_oklab,var(--_ink)_var(--nw-soft-ink,100%),var(--nw-fg))]'

/** Glow halo around a glyph or thin shape in its own ink, scaled per flavor. */
export const inkHalo =
  '[filter:drop-shadow(0_0_4px_color-mix(in_oklab,var(--_ink)_calc(60%*var(--nw-glow-strength)),transparent))]'
