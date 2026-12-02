import { describe, expect, it } from 'vitest'
import { classNames, find, read, rules } from './helpers.ts'

const all = rules(read('components.css'))
const names = classNames(all)
const inComponents = all.filter((rule) => rule.context[0] === '@layer components')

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

/** Every component's sizes, parts and variants that must survive the build. */
const SPEC: Record<string, { sizes: string[]; parts: string[]; variants: string[] }> = {
  dialog: {
    sizes: ['xs', 'sm', 'md', 'lg', 'xl', 'full'],
    parts: [
      'nw-dialog-header',
      'nw-dialog-title',
      'nw-dialog-description',
      'nw-dialog-body',
      'nw-dialog-footer',
      'nw-dialog-footer-start',
      'nw-dialog-close',
      'nw-dialog-icon',
      'nw-dialog-backdrop',
    ],
    variants: ['nw-dialog-cut', 'nw-dialog-glow', 'nw-dialog-drawer', 'nw-dialog-drawer-left'],
  },
  popover: {
    sizes: ['xs', 'sm', 'md', 'lg'],
    parts: [
      'nw-popover-header',
      'nw-popover-title',
      'nw-popover-description',
      'nw-popover-body',
      'nw-popover-footer',
      'nw-popover-close',
      'nw-popover-arrow',
    ],
    variants: ['nw-popover-wire', 'nw-popover-cut', 'nw-popover-glow'],
  },
  tooltip: {
    sizes: ['xs', 'sm', 'md', 'lg'],
    parts: ['nw-tooltip-arrow', 'nw-tooltip-kbd'],
    variants: ['nw-tooltip-glow'],
  },
  toast: {
    sizes: ['xs', 'sm', 'md', 'lg'],
    parts: [
      'nw-toast-region',
      'nw-toast-icon',
      'nw-toast-body',
      'nw-toast-title',
      'nw-toast-description',
      'nw-toast-actions',
      'nw-toast-close',
      'nw-toast-timer',
    ],
    variants: ['nw-toast-soft', 'nw-toast-solid', 'nw-toast-wire', 'nw-toast-cut', 'nw-toast-glow'],
  },
  progress: {
    sizes: ['xs', 'sm', 'md', 'lg'],
    parts: ['nw-progress-fill', 'nw-progress-row', 'nw-progress-value'],
    variants: [
      'nw-progress-striped',
      'nw-progress-pill',
      'nw-progress-cut',
      'nw-progress-glow',
      'nw-progress-indeterminate',
    ],
  },
  meter: {
    sizes: ['xs', 'sm', 'md', 'lg'],
    parts: ['nw-meter-fill', 'nw-meter-row', 'nw-meter-value'],
    variants: [
      'nw-meter-segmented',
      'nw-meter-vertical',
      'nw-meter-pill',
      'nw-meter-glow',
      'nw-meter-critical',
    ],
  },
  spinner: {
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    parts: ['nw-spinner-overlay'],
    variants: ['nw-spinner-dots', 'nw-spinner-bars'],
  },
  skeleton: {
    sizes: ['xs', 'sm', 'md', 'lg'],
    parts: [],
    variants: [
      'nw-skeleton-text',
      'nw-skeleton-circle',
      'nw-skeleton-rect',
      'nw-skeleton-inline',
      'nw-skeleton-cut',
      'nw-skeleton-static',
      'nw-skeleton-pulse',
      'nw-skeleton-neon',
    ],
  },
  table: {
    sizes: ['sm', 'md', 'lg'],
    parts: ['nw-table-wrap', 'nw-table-num', 'nw-table-sort', 'nw-table-empty', 'nw-table-ink'],
    variants: [
      'nw-table-striped',
      'nw-table-hover',
      'nw-table-bordered',
      'nw-table-sticky',
      'nw-table-caption-top',
    ],
  },
  accordion: {
    sizes: ['sm', 'md', 'lg'],
    parts: [
      'nw-accordion-item',
      'nw-accordion-trigger',
      'nw-accordion-content',
      'nw-accordion-icon',
      'nw-accordion-meta',
    ],
    variants: ['nw-accordion-boxed', 'nw-accordion-ghost'],
  },
  stat: {
    sizes: ['sm', 'md', 'lg'],
    parts: [
      'nw-stat-label',
      'nw-stat-value',
      'nw-stat-delta',
      'nw-stat-delta-up',
      'nw-stat-delta-down',
      'nw-stat-description',
      'nw-stat-icon',
      'nw-stat-group',
      'nw-stat-group-divided',
    ],
    variants: ['nw-stat-boxed', 'nw-stat-cut', 'nw-stat-wire', 'nw-stat-glow'],
  },
  empty: {
    sizes: ['sm', 'md', 'lg'],
    parts: ['nw-empty-icon', 'nw-empty-title', 'nw-empty-description', 'nw-empty-actions'],
    variants: ['nw-empty-bordered', 'nw-empty-dashed', 'nw-empty-cut', 'nw-empty-inline'],
  },
  steps: {
    sizes: ['sm', 'md', 'lg'],
    parts: ['nw-step', 'nw-step-marker', 'nw-step-body', 'nw-step-title', 'nw-step-description'],
    variants: ['nw-steps-vertical', 'nw-steps-dots', 'nw-steps-cut'],
  },
}

/** The rule whose selector (or one selector in its list) ends with this class name. Some
	components scope their intents, e.g. `.nw-table :is(tr, th, td).nw-table-success`. */
const ruleFor = (cls: string) =>
  all.find((rule) => rule.selector.split(', ').some((selector) => selector.endsWith(`.${cls}`)))

describe('group C components', () => {
  it('stay in the components layer', () => {
    expect(inComponents.length).toBe(all.length)
  })

  it.each(Object.keys(SPEC))('%s ships its base, sizes, parts and variants', (name) => {
    const spec = SPEC[name]!
    expect(names, `nw-${name}`).toContain(`nw-${name}`)
    for (const size of spec.sizes)
      expect(names, `nw-${name}-${size}`).toContain(`nw-${name}-${size}`)
    for (const part of [...spec.parts, ...spec.variants]) expect(names, part).toContain(part)
  })

  it.each(Object.keys(SPEC))('%s sets the intent triplet on all eight intents', (name) => {
    for (const intent of INTENTS) {
      const cls = `nw-${name}-${intent}`
      const rule = ruleFor(cls)
      expect(rule, cls).toBeDefined()
      expect(rule?.context[0], cls).toBe('@layer components')
      expect(rule?.declarations['--_intent'], cls).toBe(
        intent === 'neutral' ? 'var(--nw-fg-muted)' : `var(--nw-${intent})`,
      )
      expect(rule?.declarations['--_on'], cls).toBeDefined()
      expect(rule?.declarations['--_soft'], cls).toBeDefined()
    }
  })
})

describe('overlays', () => {
  it('dialog opens as a grid and animates its native backdrop', () => {
    expect(find(all, '.nw-dialog')?.declarations.display).toBe('none')
    expect(
      all.some(
        (rule) =>
          rule.selector === '.nw-dialog:is([open], [data-state])' &&
          rule.declarations.display === 'grid',
      ),
    ).toBe(true)
    const backdrop = find(all, '.nw-dialog::backdrop')
    expect(backdrop?.declarations.background).toBe('var(--nw-backdrop)')
    expect(backdrop?.declarations['backdrop-filter']).toContain('blur')
  })

  it('dialog cut routes its own fill and edge through the shared chamfer recipe', () => {
    const cut = find(all, '.nw-dialog-cut')?.declarations
    expect(cut?.['--nw-fill']).toBe('var(--_fill)')
    expect(cut?.background).toBe('var(--nw-cut-surface)')
    expect(cut?.border).toBe('0')
    expect(find(all, '.nw-dialog-cut::before')?.declarations['clip-path']).toBe(
      'var(--nw-cut-ring)',
    )
    expect(find(all, '.nw-dialog-drawer')?.declarations['--_from']).toBe('translateX(100%)')
    expect(find(all, '.nw-dialog-drawer-left')?.declarations['--_from']).toBe('translateX(-100%)')
  })

  it('popover only displays a native popover while it is open', () => {
    const open = find(inComponents, '.nw-popover[popover]:popover-open')
    expect(open?.declarations.display).toBe('flex')
    expect(find(all, '.nw-popover')?.declarations['z-index']).toBe('var(--nw-z-popover)')
    // The arrow must not be clipped by the panel it points away from.
    expect(find(all, '.nw-popover')?.declarations.overflow).toBe('visible')
  })

  it('tooltip renders attr(data-tooltip) on hover and focus, and nothing when empty', () => {
    const cssOnly = all.filter((rule) => rule.selector.includes('[data-tooltip]'))
    expect(cssOnly.length).toBeGreaterThan(0)
    expect(
      cssOnly.some(
        (rule) =>
          rule.selector.includes(':not([data-tooltip=""])') ||
          rule.selector.includes(":not([data-tooltip=''])"),
      ),
    ).toBe(true)
    const after = cssOnly.find((rule) => rule.selector.endsWith(':after'))
    expect(after?.declarations.content).toBe('attr(data-tooltip)')
    expect(after?.declarations['pointer-events']).toBe('none')
    expect(
      cssOnly.some(
        (rule) =>
          rule.selector.includes(':is(:hover, :focus-visible)') &&
          rule.declarations.opacity === '1',
      ),
    ).toBe(true)
  })

  it('toast stacks above other overlays and drains its timer', () => {
    expect(find(all, '.nw-toast-region')?.declarations['z-index']).toBe('var(--nw-z-toast)')
    expect(find(all, '.nw-toast-region')?.declarations['pointer-events']).toBe('none')
    expect(find(all, '.nw-toast')?.declarations.animation).toContain('nw-toast-in')
    const timer = find(all, '.nw-toast-timer::after')?.declarations
    expect(timer?.animation).toContain('nw-toast-timer')
    expect(timer?.animation).toContain('var(--nw-toast-duration)')
    expect(all.some((rule) => rule.context.includes('@keyframes nw-toast-timer'))).toBe(true)
    expect(find(all, '.nw-toast-solid')?.declarations['--_ink']).toBe('var(--_on)')
  })
})

describe('feedback', () => {
  it('progress paints both engine pseudo-elements and the div fill', () => {
    for (const pseudo of ['::-webkit-progress-value', '::-moz-progress-bar']) {
      const rule = find(all, `progress.nw-progress${pseudo}`)
      expect(rule, pseudo).toBeDefined()
      expect(rule?.declarations['background-color']).toBe('var(--_fill)')
    }
    expect(find(all, '.nw-progress-fill')?.declarations['inline-size']).toContain('--nw-progress')
    expect(all.some((rule) => rule.context.includes('@keyframes nw-progress-sweep'))).toBe(true)
  })

  it('meter maps the native value levels to success, warning and danger', () => {
    expect(
      find(all, 'meter.nw-meter::-webkit-meter-suboptimum-value')?.declarations['--_fill'],
    ).toBe('var(--nw-warning)')
    expect(
      find(all, 'meter.nw-meter::-webkit-meter-even-less-valid-value')?.declarations['--_fill'],
    ).toBe('var(--nw-danger)')
    expect(find(all, '.nw-meter-fill')?.declarations['inline-size']).toContain('--nw-meter')
    expect(find(all, '.nw-meter-vertical .nw-meter-fill')?.declarations['block-size']).toContain(
      '--nw-meter',
    )
  })

  it('spinner rotates with the shared keyframes; skeleton shimmers', () => {
    expect(find(all, '.nw-spinner')?.declarations.animation).toContain('nw-spin')
    expect(find(all, '.nw-spinner')?.declarations.animation).toContain('var(--_speed)')
    expect(find(all, '.nw-skeleton::after')?.declarations.animation).toContain('nw-shimmer')
    expect(find(all, '.nw-skeleton-text:last-child:not(:only-child)')?.declarations['--_w']).toBe(
      '62%',
    )
  })
})

describe('data', () => {
  it('table sorts with a masked chevron and keeps numeric columns tabular', () => {
    expect(find(all, '.nw-table .nw-table-num')?.declarations['font-variant-numeric']).toBe(
      'tabular-nums',
    )
    const sorted = find(all, '.nw-table th[aria-sort="ascending"]::after')
    expect(sorted).toBeDefined()
    expect(find(all, '.nw-table-wrap')?.declarations.overflow).toBe('auto')
  })

  it('accordion turns its chevron on aria-expanded and animates the content', () => {
    const listed = (selector: string) =>
      all.find((rule) => rule.selector.split(', ').includes(selector))
    expect(
      listed('.nw-accordion-trigger[aria-expanded="true"]:after')?.declarations.transform,
    ).toBe('rotate(180deg)')
    expect(find(all, '.nw-accordion-content[data-state="open"]')?.declarations.animation).toContain(
      'nw-accordion-in',
    )
    expect(listed('.nw-accordion-trigger:disabled')?.declarations.color).toBe(
      'var(--nw-fg-disabled)',
    )
  })

  it('steps number themselves and swap a completed marker for a check', () => {
    expect(find(all, '.nw-step-marker::before')?.declarations.content).toContain('counter(nw-step')
    const complete = all.find(
      (rule) =>
        rule.selector.includes('[data-state="complete"]') &&
        rule.selector.includes('.nw-step-marker:before'),
    )
    expect(complete?.declarations.content).toBe('""')
    expect(complete?.declarations['mask-image']).toContain('data:image/svg+xml')
    expect(find(all, '.nw-steps-vertical')).toBeDefined()
  })
})

describe('accessibility fallbacks', () => {
  const reduced = inComponents.filter((rule) =>
    rule.context.includes('@media (prefers-reduced-motion: reduce)'),
  )
  const forced = inComponents.filter((rule) =>
    rule.context.includes('@media (forced-colors: active)'),
  )

  it('reduced motion turns movement into state changes', () => {
    expect(classNames(reduced)).toEqual(
      expect.arrayContaining([
        'nw-dialog',
        'nw-popover',
        'nw-toast',
        'nw-progress',
        'nw-meter',
        'nw-spinner',
        'nw-skeleton',
      ]),
    )
    expect(find(reduced, '.nw-dialog')?.declarations['--_from']).toBe('none')
    expect(find(reduced, '.nw-toast')?.declarations['--_from']).toBe('none')
  })

  it('forced colors restores plain bordered surfaces for every component', () => {
    expect(classNames(forced)).toEqual(
      expect.arrayContaining([
        'nw-dialog',
        'nw-popover',
        'nw-tooltip',
        'nw-toast',
        'nw-progress',
        'nw-meter',
        'nw-spinner',
        'nw-skeleton',
        'nw-table',
        'nw-table-wrap',
        'nw-accordion-item',
        'nw-stat-boxed',
        'nw-empty-bordered',
        'nw-step-marker',
      ]),
    )
    for (const cls of ['nw-dialog', 'nw-popover', 'nw-tooltip', 'nw-toast']) {
      const rule = forced.find((candidate) =>
        candidate.selector.split(', ').some((selector) => selector === `.${cls}`),
      )
      // lightningcss lowercases system color keywords.
      expect(rule?.declarations.border?.toLowerCase(), cls).toBe('1px solid canvastext')
      expect(rule?.declarations.background?.toLowerCase(), cls).toBe('canvas')
    }
  })
})
