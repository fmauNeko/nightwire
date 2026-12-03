import { accentNames, flavorNames } from '@nightwire/palette'
import { expect, test } from 'vitest'
import { userEvent } from 'vitest/browser'
import { defineComponent, h } from 'vue'
import { NwBadge, NwButton } from '../../src/components/actions/index.js'
import { renderWithProvider } from '../helpers.js'

const SURFACES = ['canvas', 'canvas-subtle', 'panel', 'canvas-sunken'] as const
const INTENTS = [
  'primary',
  'secondary',
  'tertiary',
  'neutral',
  'info',
  'success',
  'warning',
  'danger',
] as const

type Rgb = readonly [number, number, number]

const canvas = Object.assign(document.createElement('canvas'), { width: 1, height: 1 })
const context = canvas.getContext('2d', { willReadFrequently: true })

/** Paints a computed CSS color over an opaque color, the way the page composites it. */
function paint(color: string, under: string): Rgb {
  if (!context) throw new Error('2d canvas context unavailable')
  context.clearRect(0, 0, 1, 1)
  context.fillStyle = under
  context.fillRect(0, 0, 1, 1)
  context.fillStyle = color
  context.fillRect(0, 0, 1, 1)
  const [r = 0, g = 0, b = 0] = context.getImageData(0, 0, 1, 1).data
  return [r, g, b]
}

const css = ([r, g, b]: Rgb) => `rgb(${r} ${g} ${b})`
const channel = (value: number) => {
  const c = value / 255
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}
const luminance = ([r, g, b]: Rgb) =>
  0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
const contrast = (a: Rgb, b: Rgb) => {
  const [light = 0, dark = 0] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

/** Contrast of an element's text on its own fill over the surrounding surface; undefined at 4.5:1+. */
function measure(element: HTMLElement): string | undefined {
  const surface = element.closest<HTMLElement>('[data-surface]')
  if (!surface) throw new Error(`${element.dataset['case']} is outside a surface`)
  const ground = paint(getComputedStyle(surface).backgroundColor, 'white')
  const fill = paint(getComputedStyle(element).backgroundColor, css(ground))
  const ink = paint(getComputedStyle(element).color, css(fill))
  const ratio = contrast(ink, fill)
  return ratio < 4.5
    ? `${surface.dataset['surface']}: ${element.dataset['case']} ${ratio.toFixed(2)}:1`
    : undefined
}

test.each(flavorNames)(
  'soft badges and soft buttons keep 4.5:1 text on every surface in %s',
  async (flavor) => {
    const Harness = defineComponent({
      setup: () => () =>
        h(
          'div',
          { 'data-flavor': flavor },
          SURFACES.map((surface) =>
            h(
              'div',
              { 'data-surface': surface, style: { backgroundColor: `var(--nw-${surface})` } },
              [
                ...INTENTS.map((intent) =>
                  h(
                    NwBadge,
                    { intent, variant: 'soft', 'data-case': `badge ${intent}` },
                    () => 'Badge',
                  ),
                ),
                ...accentNames.map((accent) =>
                  h(
                    NwBadge,
                    { accent, variant: 'soft', 'data-case': `badge ${accent}` },
                    () => 'Badge',
                  ),
                ),
                ...INTENTS.map((intent) =>
                  h(
                    NwButton,
                    { variant: 'soft', intent, 'data-case': `button ${intent}` },
                    () => 'Button',
                  ),
                ),
              ],
            ),
          ),
        ),
    })
    const screen = await renderWithProvider(Harness)
    const cases = [...screen.container.querySelectorAll<HTMLElement>('[data-case]')]
    expect(cases).toHaveLength(SURFACES.length * (INTENTS.length * 2 + accentNames.length))
    expect(cases.map(measure).filter((failure) => failure !== undefined)).toEqual([])
  },
)

test.each(flavorNames)(
  'soft, outline and ghost button hovers keep 4.5:1 text on every surface in %s',
  async (flavor) => {
    const variants = ['soft', 'outline', 'ghost'] as const
    const Harness = defineComponent({
      setup: () => () =>
        h('div', { 'data-flavor': flavor }, [
          // Hover colors are read the moment the pointer arrives: no transition to wait for.
          h('style', '[data-case] { transition: none !important; }'),
          ...SURFACES.map((surface) =>
            h(
              'div',
              { 'data-surface': surface, style: { backgroundColor: `var(--nw-${surface})` } },
              variants.flatMap((variant) =>
                INTENTS.map((intent) =>
                  h(
                    NwButton,
                    { variant, intent, 'data-case': `${variant} ${intent}` },
                    () => 'Button',
                  ),
                ),
              ),
            ),
          ),
        ]),
    })
    const screen = await renderWithProvider(Harness)
    const cases = [...screen.container.querySelectorAll<HTMLElement>('[data-case]')]
    expect(cases).toHaveLength(SURFACES.length * variants.length * INTENTS.length)
    const failures: string[] = []
    for (const element of cases) {
      await userEvent.hover(element)
      expect(element.matches(':hover')).toBe(true)
      const failure = measure(element)
      if (failure !== undefined) failures.push(`hover ${failure}`)
    }
    expect(failures).toEqual([])
  },
)
