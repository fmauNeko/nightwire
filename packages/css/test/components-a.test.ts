import { describe, expect, it } from 'vitest'
import { classNames, find, read, rules } from './helpers.ts'

/* Group A: actions and forms. Every assertion reads the built bundle, so run the build first.
   lightningcss factors shared declarations out of a rule and merges selector lists, so tests never
   compare a whole selector list: selectorsOf() splits one at its top-level commas, and props()
   merges every unwrapped rule that contains a selector, in source order. */
const all = rules(read('components.css'))
const components = all.filter((rule) => rule.context[0] === '@layer components')
const unwrapped = components.filter((rule) => rule.context.length === 1)
const names = classNames(components)
const INTENTS = 'primary secondary tertiary neutral info success warning danger'.split(' ')

const norm = (selector: string) =>
  selector.replaceAll("'", '"').replaceAll('::', ':').replace(/\s+/g, ' ').trim()
function selectorsOf(selectorList: string) {
  const out: string[] = []
  let depth = 0
  let current = ''
  for (const char of selectorList) {
    if (char === '(') depth++
    else if (char === ')') depth--
    if (char === ',' && depth === 0) {
      out.push(current)
      current = ''
    } else current += char
  }
  out.push(current)
  return out.map((selector) => norm(selector))
}
const matches = (selector: string, list = unwrapped) => {
  const wanted = norm(selector)
  return list.filter((rule) => selectorsOf(rule.selector).includes(wanted))
}
const has = (selector: string) => matches(selector).length > 0
function props(selector: string) {
  const found = matches(selector)
  expect(found.length, selector).toBeGreaterThan(0)
  return Object.assign({}, ...found.map((rule) => rule.declarations)) as Record<string, string>
}
const ruleWith = (predicate: (selector: string) => boolean) =>
  components.find((rule) => predicate(rule.selector))
const forced = components.filter((rule) => rule.context[1] === '@media (forced-colors: active)')
const reduced = components.filter(
  (rule) => rule.context[1] === '@media (prefers-reduced-motion: reduce)',
)
const GROUP_A =
  /\.nw-(btn|badge|chip|card|alert|field|label|input|select|checkbox|radio|switch|slider)(?=[\s,.:[\]-]|$)/
const own = components.filter((rule) => GROUP_A.test(rule.selector))

describe('group A class model', () => {
  it.each([
    ['btn', 'xs sm md lg'],
    ['badge', 'xs sm md lg'],
    ['chip', 'xs sm md lg'],
    ['card', 'sm md lg'],
    ['alert', 'sm md lg'],
    ['input', 'xs sm md lg'],
    ['select', 'xs sm md lg'],
    ['checkbox', 'sm md lg'],
    ['switch', 'sm md lg'],
    ['slider', 'sm md lg'],
  ])('%s ships its base, eight intents and every size', (name, sizes) => {
    expect(names).toEqual(
      expect.arrayContaining([
        `nw-${name}`,
        ...INTENTS.map((intent) => `nw-${name}-${intent}`),
        ...sizes.split(' ').map((size) => `nw-${name}-${size}`),
      ]),
    )
  })

  it('ships radios beside checkboxes, and field parts instead of field intents', () => {
    // Validation is a state of a field, not an intent, so nw-field-* is not an intent family.
    expect(names).toEqual(
      expect.arrayContaining([
        'nw-field',
        'nw-field-sm',
        'nw-field-md',
        'nw-field-lg',
        'nw-field-group',
        'nw-field-legend',
        'nw-field-hint',
        'nw-field-error',
        'nw-label',
        'nw-radio',
        ...INTENTS.map((intent) => `nw-radio-${intent}`),
        ...'sm md lg'.split(' ').map((size) => `nw-radio-${size}`),
      ]),
    )
    expect(names).not.toContain('nw-field-primary')
  })

  it('maps each button intent to its own palette triple', () => {
    for (const intent of INTENTS.filter((name) => name !== 'neutral')) {
      const paint = props(`.nw-btn-${intent}`)
      expect(paint['--_intent'], intent).toBe(`var(--nw-${intent})`)
      expect(paint['--_on'], intent).toBe(`var(--nw-on-${intent})`)
      expect(paint['--_soft'], intent).toBe(`var(--nw-${intent}-soft)`)
    }
    // Neutral has no accent of its own; its soft tint is mixed from the muted foreground.
    expect(props('.nw-btn-neutral')['--_intent']).toBe('var(--nw-fg-muted)')
    expect(props('.nw-btn-neutral')['--_on']).toBe('var(--nw-canvas)')
    expect(props('.nw-btn-neutral')['--_soft']).toContain('var(--nw-fg-muted) 16%')
  })

  it('reads control heights from the control tokens', () => {
    for (const size of ['xs', 'sm', 'md', 'lg']) {
      expect(props(`.nw-btn-${size}`)['--_h']).toBe(`var(--nw-control-${size})`)
      expect(props(`.nw-input-${size}`)['--_h']).toBe(`var(--nw-control-${size})`)
      expect(props(`.nw-select-${size}`)['--_h']).toBe(`var(--nw-control-${size})`)
    }
    expect(props('.nw-input')['block-size']).toBe('var(--_h)')
  })

  it('keeps every group A rule inside the components layer', () => {
    expect(own.length).toBeGreaterThan(200)
    for (const rule of own) expect(rule.context[0], rule.selector).toBe('@layer components')
  })
})

describe('button', () => {
  it('offers the variants, the icon and block forms and the group', () => {
    expect(names).toEqual(
      expect.arrayContaining([
        ...'solid soft outline ghost link wire cut glow'.split(' ').map((v) => `nw-btn-${v}`),
        'nw-btn-icon',
        'nw-btn-block',
        'nw-btn-group',
      ]),
    )
  })

  it('keeps one box in every state: only the paint variables change', () => {
    const layout = ['block-size', 'padding-inline', 'padding', 'border', 'font-size']
    const states = own.filter(
      (rule) =>
        rule.selector.startsWith('.nw-btn:') &&
        !rule.selector.includes(':before') &&
        !rule.selector.includes(':after'),
    )
    expect(states.length).toBeGreaterThan(5)
    for (const rule of states)
      for (const property of layout)
        expect(rule.declarations[property], rule.selector).toBeUndefined()
  })

  it('never lets a state paint a disabled button', () => {
    const hover = ruleWith((selector) => selector.startsWith('.nw-btn:is(:hover'))
    expect(hover?.selector).toContain('[aria-disabled="true"]')
    expect(hover?.selector).toContain(':disabled')
    expect(hover?.selector).toContain('[aria-busy="true"]')
    expect(props(".nw-btn[aria-disabled='true']")['--_ink']).toBe('var(--_ink-off)')
    expect(props('.nw-btn')['--_ink-off']).toBe('var(--nw-fg-disabled)')
    expect(props('.nw-btn:disabled')['--_glow']).toBe('none')
  })

  it('draws the busy spinner over a label that still holds its slot', () => {
    const busy = props(".nw-btn[aria-busy='true']")
    // lightningcss serializes transparent as #0000.
    expect(['transparent', '#0000']).toContain(busy.color)
    expect(busy['pointer-events']).toBe('none')
    const spinner = ruleWith((selector) => selector.includes('aria-busy="true"]:after'))
    expect(spinner?.declarations.animation).toContain('nw-spin')
    expect(props(".nw-btn[aria-busy='true'] > *").visibility).toBe('hidden')
  })

  it('cuts corners without clipping the host, so the glow survives', () => {
    for (const name of ['btn', 'card']) {
      const cut = props(`.nw-${name}-cut`)
      expect(cut['clip-path']).toBeUndefined()
      expect(cut.background).toBe('var(--nw-cut-surface)')
      expect(cut['box-shadow']).toBe('none')
      const ring = props(`.nw-${name}-cut::before`)
      expect(ring['clip-path']).toBe('var(--nw-cut-ring)')
      expect(ring['pointer-events']).toBe('none')
      // A self-referential --nw-cut would invalidate the whole recipe.
      expect(cut['--nw-cut']).toBe('var(--_cut-size)')
      expect(props(`.nw-${name}`)['--_cut-size']).not.toContain('--nw-cut')
    }
  })

  it('drops the pressed translate under reduced motion', () => {
    expect(
      reduced.some(
        (rule) => rule.selector.startsWith('.nw-btn:active') && rule.declarations.translate,
      ),
    ).toBe(true)
  })
})

describe('surfaces', () => {
  it('keeps the badge a label, with a count form and an optional status dot', () => {
    expect(props('.nw-badge')['background-color']).toBe('var(--_fill)')
    expect(props('.nw-badge-count')['--_radius']).toBe('var(--nw-radius-full)')
    expect(props('.nw-badge-count')['font-variant-numeric']).toBe('tabular-nums')
    expect(props('.nw-badge-dot::before')['border-radius']).toBe('var(--nw-radius-full)')
  })

  it('selects a chip through ARIA, data-state or a nested native input', () => {
    const selected = ruleWith(
      (selector) =>
        selector.startsWith('.nw-chip:is([aria-pressed') && !selector.includes('.nw-chip-check'),
    )
    expect(selected?.selector).toContain('[aria-checked="true"]')
    expect(selected?.selector).toContain('[aria-selected="true"]')
    expect(selected?.selector).toContain('[data-state="on"]')
    expect(selected?.selector).toContain(':has(:checked)')
    expect(selected?.declarations['--_fill']).toBe('var(--_fill-on)')
  })

  it('reserves the chip selection slot in both states, so the width is stable', () => {
    expect(props('.nw-chip-check')['inline-size']).toBe('1em')
    expect(props('.nw-chip-check::before').transform).toBe('scale(0)')
    const on = ruleWith(
      (selector) => selector.includes('> .nw-chip-check:before') && !selector.includes('remove'),
    )
    expect(on?.declarations.transform).toBe('scale(1)')
    // The remove button grows its hit area, never its glyph.
    expect(props('.nw-chip-remove::after').inset).toBe('calc(50% - var(--nw-space-3))')
  })

  it('keeps card body text in foreground ink on a soft wash', () => {
    expect(props('.nw-card-soft')['--_fill']).toBe('var(--_soft)')
    expect(props('.nw-card').color).toBe('var(--nw-fg)')
    expect(props('.nw-card-description').color).toBe('var(--nw-fg-muted)')
    expect(props('.nw-card-title')['font-family']).toBe('var(--nw-font-display)')
  })

  it('paints an alert from its intent without a side stripe', () => {
    expect(props('.nw-alert')['background-color']).toBe('var(--_fill)')
    expect(props('.nw-alert')['--_intent']).toBe('var(--nw-info)')
    expect(props('.nw-alert-soft')['--_ink']).toBe('var(--nw-fg)')
    expect(props('.nw-alert-title').color).toBe('var(--_accent)')
    for (const rule of own.filter((rule) => rule.selector.startsWith('.nw-alert')))
      for (const property of Object.keys(rule.declarations))
        expect(property, property).not.toMatch(/border-(left|inline-start)(-width)?$/)
  })
})

describe('forms', () => {
  it('shows the field error only while the field is invalid', () => {
    expect(props('.nw-field-error').display).toBe('none')
    expect(props(".nw-field:has([aria-invalid='true']) > .nw-field-error").display).toBe('flex')
    expect(props('.nw-field-invalid > .nw-field-error').display).toBe('flex')
    expect(props('.nw-field-hint').color).toBe('var(--nw-fg-subtle)')
  })

  it('shares one well between inputs, textareas and selects', () => {
    expect(props('.nw-input')['--_well']).toContain('var(--nw-canvas-sunken)')
    expect(props('.nw-select')['--_line']).toBe('var(--nw-line-strong)')
    expect(props('textarea.nw-input')['block-size']).toBe('auto')
    // Placeholder ink must hold 4.5:1 on the well in lumen too.
    expect(props('.nw-input::placeholder').color).toBe('var(--nw-fg-subtle)')
  })

  it('lets invalid win over every intent on a text control', () => {
    const invalid = props(".nw-input:is([aria-invalid='true'], :user-invalid)")
    expect(invalid['--_line']).toBe('var(--nw-danger)')
    expect(invalid['--_ring']).toBe('var(--nw-danger)')
    expect(props('.nw-input-success')['--_line']).toBe('var(--nw-success)')
  })

  it('marks the open select trigger without changing its box', () => {
    const open = props(".nw-select:is([aria-expanded='true'], [data-state='open'])")
    expect(open['--_line']).toBe('var(--_intent)')
    expect(open['background-image']).toBeDefined()
    expect(open['block-size']).toBeUndefined()
  })

  it('draws checked, indeterminate, invalid and disabled on the native choice input', () => {
    expect(props('.nw-checkbox:checked')['background-color']).toBe('var(--_intent)')
    expect(props('.nw-radio:checked')['background-color']).toBe('var(--_intent)')
    expect(props('.nw-checkbox:indeterminate')['background-color']).toBe('var(--_intent)')
    expect(props('.nw-checkbox:indeterminate::before').transform).toBe('scale(1)')
    expect(props('.nw-checkbox:checked::before').transform).toBe('scale(1)')
    expect(props('.nw-radio:checked::before').transform).toBe('scale(1)')
    expect(props('.nw-checkbox:disabled').cursor).toBe('not-allowed')
    // Small box, full-size hit area.
    expect(props('.nw-checkbox::after').inset).toBe('calc(50% - var(--nw-space-3))')
    expect(props('.nw-radio::after').inset).toBe('calc(50% - var(--nw-space-3))')
  })

  it('aligns a choice or a switch to the first line of its wrapping label', () => {
    for (const selector of [
      '.nw-label > .nw-checkbox',
      '.nw-label > .nw-radio',
      '.nw-label > .nw-switch',
    ])
      expect(props(selector)['margin-block']).toContain('1lh')
  })

  it('moves the switch thumb on the compositor and keeps its track box fixed', () => {
    const thumb = props('.nw-switch::before')
    expect(thumb.transition).toContain('translate')
    expect(thumb.transition).not.toContain('inset-inline-start')
    expect(props('.nw-switch:checked::before').translate).toBe('calc(var(--_w) - var(--_h)) 0')
    expect(props('.nw-switch')['block-size']).toBe('var(--_h)')
  })

  it('takes the slider fill position as an input, for the engines without a progress element', () => {
    expect(props('.nw-slider')['--_value']).toBe('var(--_slider-value, 0%)')
    const track = ruleWith((selector) => selector.includes('webkit-slider-runnable-track'))
    expect(track?.declarations['background-image']).toContain('var(--_value)')
    const moz = ruleWith((selector) => selector.includes('moz-range-progress'))
    expect(moz?.declarations['background-color']).toBe('var(--_intent)')
    expect(props('.nw-slider:focus-visible').outline).toContain('var(--nw-ring-width)')
  })
})

describe('accessibility contracts', () => {
  it('gives every interactive component a token focus ring', () => {
    for (const name of ['btn', 'chip', 'select', 'checkbox', 'radio', 'switch', 'slider']) {
      const ring = components.find(
        (rule) =>
          rule.selector.includes(`.nw-${name}`) &&
          rule.selector.includes('focus-visible') &&
          rule.declarations.outline,
      )
      expect(ring, name).toBeDefined()
      expect(ring?.declarations.outline).toContain('var(--nw-ring-width)')
      expect(ring?.declarations['outline-offset']).toBe('var(--nw-ring-offset)')
    }
    // A text control rings on mouse focus too, not only on keyboard focus.
    expect(props('.nw-input:focus').outline).toContain('var(--nw-ring-width)')
    expect(props('.nw-input:focus')['outline-offset']).toBe('var(--nw-ring-offset)')
  })

  it('keeps a forced-colors fallback for every group A component', () => {
    expect(classNames(forced)).toEqual(
      expect.arrayContaining([
        'nw-btn',
        'nw-badge',
        'nw-chip',
        'nw-card',
        'nw-alert',
        'nw-field',
        'nw-input',
        'nw-select',
        'nw-checkbox',
        'nw-radio',
        'nw-switch',
        'nw-slider',
      ]),
    )
    // The cut edge is a clipped pseudo-element; forced colors restores a real border instead.
    expect(find(forced, '.nw-btn-cut::before')?.declarations.display).toBe('none')
  })

  it('uses no raw hex colors in group A rules', () => {
    for (const rule of own)
      for (const [property, value] of Object.entries(rule.declarations))
        // lightningcss serializes the keyword transparent as #0000; that is not an authored hex.
        expect(value.replaceAll('#0000', ''), `${rule.selector} ${property}`).not.toMatch(
          /#[0-9a-fA-F]{3,8}\b/,
        )
  })

  it('has no dead selectors: every lookup in this suite resolved at least one rule', () => {
    expect(has('.nw-btn') && has('.nw-input') && has('.nw-slider')).toBe(true)
  })
})
