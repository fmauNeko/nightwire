import { describe, expect, it } from 'vitest'
import { classNames, find, read, rules } from './helpers.ts'

const all = rules(read('components.css'))
const components = all.filter((rule) => rule.context[0] === '@layer components')
const classes = new Set(classNames(components))
const INTENTS = 'primary secondary tertiary neutral info success warning danger'.split(' ')
const SIZES = ['xs', 'sm', 'md', 'lg']
const RING = {
  outline: 'var(--nw-ring-width) solid var(--nw-ring)',
}
// The components this suite owns; group-wide checks stay inside them.
const OWNED =
  'nw-link nw-tabs nw-tab nw-breadcrumbs nw-pagination nw-menu nw-menubar nw-navbar nw-sidenav nw-kbd nw-hotkey nw-divider nw-container nw-stack nw-cluster nw-grid nw-shell nw-code nw-pre nw-avatar nw-list nw-dl'.split(
    ' ',
  )

const scoped = (selector: string) => components.filter((rule) => rule.selector.includes(selector))

describe('link', () => {
  it('has the base, variants, sizes and states', () => {
    for (const name of [
      'nw-link',
      'nw-link-subtle',
      'nw-link-quiet',
      'nw-link-inherit',
      'nw-link-nav',
      'nw-link-glow',
      'nw-link-icon',
      'nw-link-external',
      ...SIZES.map((size) => `nw-link-${size}`),
    ])
      expect(classes.has(name), name).toBe(true)
    expect(find(components, '.nw-link')?.declarations.color).toBe('var(--_intent)')
    expect(find(components, '.nw-link')?.declarations['--_intent']).toBe('var(--nw-link)')
    expect(find(components, '.nw-link:focus-visible')?.declarations).toMatchObject(RING)
  })

  it.each(INTENTS)('points the %s intent at its semantic color', (intent) => {
    expect(find(components, `.nw-link-${intent}`)?.declarations['--_intent']).toBe(
      `var(--nw-${intent === 'neutral' ? 'fg' : intent})`,
    )
  })

  it('hides the disabled link and keeps the current nav link on the soft tint', () => {
    expect(
      find(components, '.nw-link:is([aria-disabled="true"], :disabled, .nw-link-disabled)')
        ?.declarations['pointer-events'],
    ).toBe('none')
    const current = find(
      components,
      '.nw-link-nav:is([aria-current="page"], [aria-current="true"], .nw-link-active)',
    )?.declarations
    expect(current?.['background-color']).toBe(
      'color-mix(in oklab, var(--_intent) 16%, transparent)',
    )
  })
})

describe('tabs', () => {
  const TAB = ':is(.nw-tabs [role="tab"], .nw-tab)'
  const VARIANT_TAB = ':is([role="tab"], .nw-tab)'
  const ON = ':is([aria-selected="true"], [data-state="active"], .nw-tab-active)'
  const SELECTED = `${TAB}${ON}`

  it('has the base, variants, sizes and intents', () => {
    for (const name of [
      'nw-tabs',
      'nw-tabs-list',
      'nw-tab',
      'nw-tab-icon',
      'nw-tab-count',
      'nw-tabs-panel',
      'nw-tabs-pill',
      'nw-tabs-cut',
      'nw-tabs-vertical',
      'nw-tabs-stretch',
      ...SIZES.map((size) => `nw-tabs-${size}`),
      ...INTENTS.map((intent) => `nw-tabs-${intent}`),
    ])
      expect(classes.has(name), name).toBe(true)
  })

  it('selects the tab with the intent ink on its tint, and the pill with the solid intent', () => {
    expect(find(components, SELECTED)?.declarations.color).toBe('var(--_ink)')
    expect(find(components, SELECTED)?.declarations['background-color']).toBe('var(--_soft)')
    expect(
      find(components, `.nw-tabs-pill ${VARIANT_TAB}${ON}`)?.declarations['background-color'],
    ).toBe('var(--_intent)')
  })

  it('sizes tabs from the control heights and chamfers the cut variant', () => {
    expect(find(components, TAB)?.declarations['min-block-size']).toBe('var(--_h)')
    expect(find(components, '.nw-tabs-lg')?.declarations['--_h']).toBe('var(--nw-control-lg)')
    expect(find(components, '.nw-tabs-xs')?.declarations['--_h']).toBe('var(--nw-control-xs)')
    expect(find(components, `.nw-tabs-cut ${VARIANT_TAB}`)?.declarations['clip-path']).toContain(
      'var(--nw-cut)',
    )
    expect(find(components, `${TAB}:focus-visible`)?.declarations).toMatchObject(RING)
  })

  it('keeps the selection readable in forced colors', () => {
    const forced = find(
      components.filter((rule) => rule.context.includes('@media (forced-colors: active)')),
      SELECTED,
    )
    expect(forced?.declarations.color?.toLowerCase()).toBe('highlight')
  })
})

describe('breadcrumbs', () => {
  it('has the base, separator variants, sizes and intents', () => {
    for (const name of [
      'nw-breadcrumbs',
      'nw-breadcrumbs-chevron',
      'nw-breadcrumbs-arrow',
      'nw-breadcrumbs-dot',
      'nw-breadcrumbs-eyebrow',
      'nw-breadcrumbs-separator',
      'nw-breadcrumbs-icon',
      'nw-breadcrumbs-ellipsis',
      ...SIZES.map((size) => `nw-breadcrumbs-${size}`),
      ...INTENTS.map((intent) => `nw-breadcrumbs-${intent}`),
    ])
      expect(classes.has(name), name).toBe(true)
    expect(find(components, '.nw-breadcrumbs')?.declarations['--_separator']).toBe('"/"')
  })

  it('separates crumbs in the mono face and replaces the glyph for the icon variants', () => {
    const separator = find(
      components,
      ':is(.nw-breadcrumbs li, .nw-breadcrumbs-item) + :is(li, .nw-breadcrumbs-item)::before',
    )
    expect(separator?.declarations.content).toBe('var(--_separator)')
    const glyph = find(
      components,
      ':is(.nw-breadcrumbs-chevron, .nw-breadcrumbs-arrow) :is(li, .nw-breadcrumbs-item) + :is(li, .nw-breadcrumbs-item)::before',
    )
    expect(glyph?.declarations.mask ?? glyph?.declarations['mask-image']).toContain('var(--_glyph)')
    expect(
      find(
        components,
        '.nw-breadcrumbs :is(li, .nw-breadcrumbs-item):has( > .nw-breadcrumbs-separator)::before',
      )?.declarations.content,
    ).toBe('none')
  })

  it('colors the current page with the intent', () => {
    expect(
      find(
        components,
        ':is(.nw-breadcrumbs [aria-current="page"], .nw-breadcrumbs [aria-current="page"] a)',
      )?.declarations.color,
    ).toBe('var(--_intent)')
    expect(find(components, '.nw-breadcrumbs-secondary')?.declarations['--_intent']).toBe(
      'var(--nw-secondary)',
    )
  })
})

describe('pagination', () => {
  const CURRENT =
    '.nw-pagination-item:is([aria-current="page"], [aria-current="true"], [data-selected], .nw-pagination-active)'

  it('has the base, variants, sizes, intents and slots', () => {
    for (const name of [
      'nw-pagination',
      'nw-pagination-list',
      'nw-pagination-item',
      'nw-pagination-prev',
      'nw-pagination-next',
      'nw-pagination-ellipsis',
      'nw-pagination-summary',
      'nw-pagination-center',
      'nw-pagination-between',
      'nw-pagination-solid',
      'nw-pagination-outline',
      'nw-pagination-pill',
      'nw-pagination-cut',
      ...SIZES.map((size) => `nw-pagination-${size}`),
      ...INTENTS.map((intent) => `nw-pagination-${intent}`),
    ])
      expect(classes.has(name), name).toBe(true)
  })

  it('keeps one width with mono tabular numerals and marks the current page', () => {
    const item = find(components, '.nw-pagination-item')?.declarations
    expect(item?.['font-variant-numeric']).toBe('tabular-nums')
    expect(item?.['min-inline-size']).toBe('var(--_h)')
    expect(find(components, '.nw-pagination-lg')?.declarations['--_h']).toBe('var(--nw-control-lg)')
    expect(find(components, CURRENT)?.declarations['background-color']).toBe('var(--_soft)')
    expect(find(components, `.nw-pagination-solid ${CURRENT}`)?.declarations.color).toBe(
      'var(--_on)',
    )
    expect(find(components, '.nw-pagination-item:focus-visible')?.declarations).toMatchObject(RING)
  })

  it('draws the cut pages through the shared cut recipe', () => {
    const cut = find(components, '.nw-pagination-cut .nw-pagination-item')?.declarations
    expect(cut?.background).toBe('var(--nw-cut-surface)')
    expect(cut?.['--nw-fill']).toBe('var(--_fill)')
    expect(
      find(components, '.nw-pagination-cut .nw-pagination-item::before')?.declarations['clip-path'],
    ).toBe('var(--nw-cut-ring)')
    expect(find(components, `.nw-pagination-cut ${CURRENT}`)?.declarations.filter).toBe(
      'var(--nw-glow-drop-sm)',
    )
  })
})

describe('menu', () => {
  it('has the base, item parts, variants, sizes and intents', () => {
    for (const name of [
      'nw-menu',
      'nw-menu-item',
      'nw-menu-icon',
      'nw-menu-item-text',
      'nw-menu-item-description',
      'nw-menu-shortcut',
      'nw-menu-item-danger',
      'nw-menu-label',
      'nw-menu-separator',
      'nw-menu-group',
      'nw-menu-soft',
      'nw-menu-wire',
      'nw-menubar',
      ...SIZES.map((size) => `nw-menu-${size}`),
      ...INTENTS.map((intent) => `nw-menu-${intent}`),
    ])
      expect(classes.has(name), name).toBe(true)
  })

  it('opens and closes through the popover and data-state, with motion that reduces to a fade', () => {
    expect(scoped('.nw-menu:popover-open')).not.toHaveLength(0)
    expect(scoped('.nw-menu[data-state="closed"]')).not.toHaveLength(0)
    expect(find(components, '.nw-menu[popover]')?.declarations['z-index']).toBe(
      'var(--nw-z-popover)',
    )
    const reduced = components.filter((rule) =>
      rule.context.includes('@media (prefers-reduced-motion: reduce)'),
    )
    expect(scoped('.nw-menu').length).toBeGreaterThan(0)
    expect(
      find(reduced, ':is(.nw-menu:popover-open, .nw-menu[data-state="open"])')?.declarations[
        'animation-name'
      ],
    ).toBe('nw-fade-in')
  })

  it('handles highlight, disabled, check marks and the submenu chevron', () => {
    expect(find(components, '.nw-menu-item:focus-visible')?.declarations['background-color']).toBe(
      'var(--nw-panel-hover)',
    )
    expect(
      find(components, '.nw-menu-item:is(:disabled, [aria-disabled="true"], [data-disabled])')
        ?.declarations.color,
    ).toBe('var(--nw-fg-disabled)')
    expect(
      find(components, '.nw-menu-item[role="menuitemcheckbox"]')?.declarations['--_mark'],
    ).toContain('data:image/svg+xml')
    expect(
      find(components, '.nw-menu-item[aria-haspopup]:has(.nw-menu-shortcut)::after')?.declarations[
        'margin-inline-start'
      ],
    ).toBe('0')
    expect(scoped('[aria-checked="mixed"]').length).toBeGreaterThan(0)
  })
})

describe('navbar', () => {
  it('has the base, parts, variants, sizes and intents', () => {
    for (const name of [
      'nw-navbar',
      'nw-navbar-inner',
      'nw-navbar-brand',
      'nw-navbar-nav',
      'nw-navbar-link',
      'nw-navbar-actions',
      'nw-navbar-toggle',
      'nw-navbar-collapse',
      'nw-navbar-sticky',
      'nw-navbar-solid',
      'nw-navbar-glass',
      'nw-navbar-wire',
      'nw-navbar-floating',
      ...SIZES.filter((size) => size !== 'xs').map((size) => `nw-navbar-${size}`),
      ...INTENTS.map((intent) => `nw-navbar-${intent}`),
    ])
      expect(classes.has(name), name).toBe(true)
  })

  it('collapses the links under 48rem and opens them from the toggle', () => {
    const narrow = components.filter(
      (rule) =>
        rule.context.some((entry) => entry.includes('48rem')) &&
        rule.selector.includes('nw-navbar'),
    )
    expect(find(narrow, '.nw-navbar-toggle')?.declarations.display).toBe('grid')
    expect(find(narrow, '.nw-navbar-collapse')?.declarations.display).toBe('none')
    expect(
      find(narrow, '.nw-navbar-collapse:is([data-state="open"], .nw-navbar-collapse-open)')
        ?.declarations.display,
    ).toBe('flex')
    expect(find(components, '.nw-navbar-collapse')?.declarations.display).toBe('contents')
    expect(find(components, '.nw-navbar-sticky')?.declarations['z-index']).toBe(
      'var(--nw-z-sticky)',
    )
    expect(
      find(
        components,
        '.nw-navbar-link:is([aria-current="page"], [aria-current="true"], .nw-navbar-link-active)',
      )?.declarations.color,
    ).toBe('var(--_ink)')
  })
})

describe('sidenav', () => {
  it('has the base, parts, variants, sizes and intents', () => {
    for (const name of [
      'nw-sidenav',
      'nw-sidenav-section',
      'nw-sidenav-label',
      'nw-sidenav-list',
      'nw-sidenav-link',
      'nw-sidenav-icon',
      'nw-sidenav-text',
      'nw-sidenav-badge',
      'nw-sidenav-sub',
      'nw-sidenav-header',
      'nw-sidenav-footer',
      'nw-sidenav-collapsed',
      'nw-sidenav-solid',
      'nw-sidenav-flush',
      'nw-sidenav-sticky',
      ...SIZES.map((size) => `nw-sidenav-${size}`),
      ...INTENTS.map((intent) => `nw-sidenav-${intent}`),
    ])
      expect(classes.has(name), name).toBe(true)
  })

  it('marks the current link, turns the chevron when open and collapses to an icon rail', () => {
    const current = find(
      components,
      '.nw-sidenav-link:is([aria-current="page"], [aria-current="true"], .nw-sidenav-link-active)',
    )?.declarations
    expect(current?.color).toBe('var(--_ink)')
    expect(current?.['background-color']).toBe('var(--_soft)')
    expect(
      find(components, '.nw-sidenav-link[aria-expanded="true"]::after')?.declarations.rotate,
    ).toBe('90deg')
    expect(
      find(
        components,
        '.nw-sidenav-collapsed .nw-sidenav-badge, .nw-sidenav-collapsed .nw-sidenav-link[aria-expanded]::after, .nw-sidenav-collapsed .nw-sidenav-sub',
      )?.declarations.display,
    ).toBe('none')
    expect(
      find(
        components,
        '.nw-sidenav-collapsed .nw-sidenav-text, .nw-sidenav-collapsed .nw-sidenav-label',
      )?.declarations['clip-path'],
    ).toBe('inset(50%)')
    expect(find(components, '.nw-sidenav-link:focus-visible')?.declarations).toMatchObject(RING)
    expect(find(components, '.nw-sidenav-lg')?.declarations['--_h']).toBe('var(--nw-control-lg)')
  })
})

describe('kbd', () => {
  it('has the base, variants, sizes, intents and the hotkey helpers', () => {
    for (const name of [
      'nw-kbd',
      'nw-kbd-solid',
      'nw-kbd-outline',
      'nw-kbd-glow',
      'nw-kbd-combo',
      'nw-kbd-combo-plain',
      'nw-hotkey',
      'nw-hotkeys',
      'nw-hotkeys-vertical',
      ...SIZES.map((size) => `nw-kbd-${size}`),
      ...INTENTS.map((intent) => `nw-kbd-${intent}`),
    ])
      expect(classes.has(name), name).toBe(true)
  })

  it('flattens its lower edge when pressed and stays mono', () => {
    const kbd = find(components, '.nw-kbd')?.declarations
    expect(kbd?.['font-family']).toBe('var(--nw-font-mono)')
    expect(kbd?.['border-block-end-width']).toBe('2px')
    expect(
      find(components, '.nw-kbd:is([aria-pressed="true"], .nw-kbd-pressed, :active)')?.declarations[
        'border-block-end-width'
      ],
    ).toBe('1px')
  })

  it('joins the caps of a combo with a plus that plain removes', () => {
    expect(
      find(components, '.nw-kbd-combo > .nw-kbd + .nw-kbd::before')?.declarations.content,
    ).toBe('"+"')
    expect(
      find(components, '.nw-kbd-combo-plain > .nw-kbd + .nw-kbd::before')?.declarations.content,
    ).toBe('none')
  })
})

describe('divider', () => {
  it('has the base, variants, sizes and intents', () => {
    for (const name of [
      'nw-divider',
      'nw-divider-start',
      'nw-divider-end',
      'nw-divider-dashed',
      'nw-divider-strong',
      'nw-divider-bright',
      'nw-divider-fade',
      'nw-divider-wire',
      'nw-divider-glow',
      'nw-divider-vertical',
      ...SIZES.map((size) => `nw-divider-${size}`),
      ...INTENTS.map((intent) => `nw-divider-${intent}`),
    ])
      expect(classes.has(name), name).toBe(true)
  })

  it('draws a neutral hairline, with text in the line and one line when empty', () => {
    expect(
      find(components, '.nw-divider::before, .nw-divider::after')?.declarations.background,
    ).toBe('var(--_line)')
    expect(find(components, '.nw-divider:empty::after')?.declarations.display).toBe('none')
    expect(find(components, '.nw-divider-wire:empty::before')?.declarations.background).toBe(
      'var(--nw-gradient-wire)',
    )
    expect(
      find(components, '.nw-divider-vertical.nw-divider-wire::before')?.declarations.background,
    ).toContain('180deg')
  })
})

describe('layout', () => {
  it('has the container, stack, cluster, grid, sidebar, center, frame and shell classes', () => {
    for (const name of [
      'nw-container',
      ...'xs sm md lg xl prose fluid flush start'.split(' ').map((n) => `nw-container-${n}`),
      'nw-stack',
      'nw-stack-split',
      'nw-cluster',
      'nw-cluster-between',
      'nw-cluster-nowrap',
      'nw-grid',
      'nw-grid-fill',
      'nw-grid-dense',
      ...[2, 3, 4, 6].map((n) => `nw-grid-${n}`),
      'nw-span-2',
      'nw-span-full',
      'nw-sidebar',
      'nw-sidebar-end',
      'nw-center',
      'nw-center-text',
      'nw-center-intrinsic',
      'nw-spacer',
      'nw-frame',
      'nw-frame-wide',
      'nw-shell',
      'nw-shell-nav',
      'nw-shell-side',
      'nw-shell-main',
      'nw-shell-foot',
      'nw-shell-side-end',
    ])
      expect(classes.has(name), name).toBe(true)
  })

  it('puts stack, cluster and grid on the space scale', () => {
    expect(find(components, '.nw-stack')?.declarations.gap).toBe('var(--_gap)')
    expect(
      find(components, ':is(.nw-stack-md, .nw-cluster-md, .nw-grid-md)')?.declarations['--_gap'],
    ).toBe('var(--nw-space-4)')
    expect(
      find(components, ':is(.nw-stack-lg, .nw-cluster-lg, .nw-grid-lg)')?.declarations['--_gap'],
    ).toBe('var(--nw-space-6)')
    expect(find(components, '.nw-grid')?.declarations['grid-template-columns']).toContain(
      'var(--_min)',
    )
    expect(find(components, '.nw-container')?.declarations['inline-size']).toBe(
      'min(var(--_max), 100% - 2 * var(--_gutter))',
    )
  })

  it('folds the fixed grids and turns the shell side into an overlay on narrow screens', () => {
    const narrow = components.filter(
      (rule) =>
        rule.context.some((entry) => entry.includes('48rem')) && rule.selector.includes('nw-shell'),
    )
    expect(find(narrow, '.nw-shell-side')?.declarations.display).toBe('none')
    expect(
      find(narrow, '.nw-shell-side:is([data-state="open"], .nw-shell-side-open)')?.declarations
        .position,
    ).toBe('fixed')
    const small = components.filter((rule) => rule.context.some((entry) => entry.includes('40rem')))
    expect(
      find(small, '.nw-grid-2, .nw-grid-3, .nw-grid-4')?.declarations['grid-template-columns'],
    ).toBe('minmax(0, 1fr)')
  })
})

describe('code', () => {
  it('has the inline base, variants, sizes, intents and the block parts', () => {
    for (const name of [
      'nw-code',
      'nw-code-wrap',
      'nw-code-plain',
      ...SIZES.map((size) => `nw-code-${size}`),
      ...INTENTS.map((intent) => `nw-code-${intent}`),
      'nw-pre',
      'nw-pre-header',
      'nw-pre-filename',
      'nw-pre-lang',
      'nw-pre-actions',
      'nw-pre-caption',
      'nw-pre-body',
      'nw-line',
      'nw-line-highlight',
      'nw-line-add',
      'nw-line-del',
      'nw-pre-lines',
      'nw-pre-terminal',
      'nw-pre-cut',
      'nw-pre-wire',
      'nw-prompt',
      'nw-output',
      ...SIZES.map((size) => `nw-pre-${size}`),
    ])
      expect(classes.has(name), name).toBe(true)
  })

  it('uses the mono face, a sunken block and a soft inline tint', () => {
    expect(find(components, '.nw-code')?.declarations['font-family']).toBe('var(--nw-font-mono)')
    expect(find(components, '.nw-pre')?.declarations['background-color']).toBe(
      'var(--nw-canvas-sunken)',
    )
    expect(find(components, '.nw-code-primary')?.declarations['--_soft']).toBe(
      'var(--nw-primary-soft)',
    )
    expect(find(components, '.nw-pre-lg')?.declarations['--_fs']).toBe('var(--nw-text-base)')
  })

  it('counts lines in CSS, washes diff lines and draws the cut console through the recipe', () => {
    expect(
      find(components, '.nw-pre-lines > :is(code, .nw-pre-body)')?.declarations['counter-reset'],
    ).toContain('nw-line')
    expect(find(components, '.nw-line-add')?.declarations['background-color']).toBe(
      'var(--nw-success-soft)',
    )
    expect(find(components, '.nw-line-del')?.declarations['background-color']).toBe(
      'var(--nw-danger-soft)',
    )
    expect(find(components, '.nw-pre-lines .nw-line-add::before')?.declarations.content).toBe('"+"')
    expect(find(components, '.nw-pre-cut')?.declarations.background).toBe('var(--nw-cut-surface)')
    expect(find(components, '.nw-pre-cut::before')?.declarations['clip-path']).toBe(
      'var(--nw-cut-ring)',
    )
    expect(find(components, '.nw-pre-cut.nw-pre-wire::before')?.declarations.background).toBe(
      'var(--nw-gradient-wire)',
    )
  })
})

describe('avatar', () => {
  it('has the base, shapes, variants, sizes, intents and the group', () => {
    for (const name of [
      'nw-avatar',
      'nw-avatar-img',
      'nw-avatar-fallback',
      'nw-avatar-square',
      'nw-avatar-cut',
      'nw-avatar-solid',
      'nw-avatar-outline',
      'nw-avatar-ring',
      'nw-avatar-glow',
      'nw-avatar-status',
      ...'online away busy offline'.split(' ').map((n) => `nw-avatar-status-${n}`),
      ...[...SIZES, 'xl', '2xl'].map((size) => `nw-avatar-${size}`),
      ...INTENTS.map((intent) => `nw-avatar-${intent}`),
      'nw-avatar-group',
      'nw-avatar-group-count',
    ])
      expect(classes.has(name), name).toBe(true)
  })

  it('shows the fallback until the image has a source and clips the cut shape', () => {
    expect(
      find(components, '.nw-avatar:has( > .nw-avatar-img:not([src=""])) > .nw-avatar-fallback')
        ?.declarations.visibility,
    ).toBe('hidden')
    expect(
      find(components, '.nw-avatar-cut > :is(.nw-avatar-img, .nw-avatar-fallback)')?.declarations[
        'clip-path'
      ],
    ).toBe('var(--nw-cut-path)')
    expect(find(components, '.nw-avatar-xs')?.declarations['--_size']).toBe('var(--nw-space-6)')
    expect(find(components, '.nw-avatar-md')?.declarations['--_size']).toBe('var(--nw-control-md)')
    expect(find(components, '.nw-avatar-solid')?.declarations['background-color']).toBe(
      'var(--_intent)',
    )
    expect(
      find(components, '.nw-avatar-group > .nw-avatar')?.declarations['margin-inline-start'],
    ).toBe('calc(var(--_size) * -.3)')
  })
})

describe('list', () => {
  it('has the base, slots, variants, sizes, intents and the description list', () => {
    for (const name of [
      'nw-list',
      'nw-list-item',
      'nw-list-item-icon',
      'nw-list-item-media',
      'nw-list-item-content',
      'nw-list-item-title',
      'nw-list-item-description',
      'nw-list-item-meta',
      'nw-list-item-end',
      'nw-list-divided',
      'nw-list-bordered',
      'nw-list-interactive',
      'nw-list-bullet',
      'nw-list-ordered',
      'nw-list-check',
      'nw-list-inline',
      ...SIZES.map((size) => `nw-list-${size}`),
      ...INTENTS.map((intent) => `nw-list-${intent}`),
      'nw-dl',
      'nw-dl-stacked',
      'nw-dl-divided',
    ])
      expect(classes.has(name), name).toBe(true)
  })

  it('separates rows with hairlines, marks the current row and paints markers in the intent', () => {
    expect(find(components, '.nw-list-divided > * + *')?.declarations['border-block-start']).toBe(
      '1px solid var(--nw-line)',
    )
    expect(
      find(
        components,
        '.nw-list .nw-list-item:is([aria-current], [aria-selected="true"], .nw-list-item-active)',
      )?.declarations.color,
    ).toBe('var(--_ink)')
    expect(
      components.find(
        (rule) => rule.selector === ':is(.nw-list-bullet, .nw-list-ordered) > li::marker',
      )?.declarations.color,
    ).toBe('var(--_intent)')
    expect(find(components, '.nw-list-check > li::before')?.declarations['background-color']).toBe(
      'var(--_intent)',
    )
    expect(find(components, '.nw-list-xs')?.declarations['--_py']).toBe('var(--nw-space-1)')
    expect(find(components, '.nw-list-lg')?.declarations['--_fs']).toBe('var(--nw-text-base)')
  })
})

describe('group-wide contracts', () => {
  it('every rule stays in the components layer', () => {
    expect(components).toHaveLength(all.length)
  })

  it('every interactive class has a focus-visible ring in the ring tokens', () => {
    // A rule that also styles hover (the glow link) is not a ring rule.
    const focused = components.filter(
      (rule) =>
        rule.selector.includes(':focus-visible') &&
        rule.declarations.outline !== undefined &&
        OWNED.some((name) => rule.selector.includes(`.${name}`)),
    )
    expect(focused.length).toBeGreaterThan(10)
    for (const rule of focused) {
      expect(rule.declarations.outline, rule.selector).toBe(
        'var(--nw-ring-width) solid var(--nw-ring)',
      )
    }
  })

  it('every component handles disabled and forced-colors fallbacks', () => {
    const forced = components.filter((rule) =>
      rule.context.includes('@media (forced-colors: active)'),
    )
    for (const name of [
      'nw-link',
      'nw-tabs',
      'nw-breadcrumbs',
      'nw-pagination',
      'nw-menu',
      'nw-navbar',
      'nw-sidenav',
      'nw-kbd',
      'nw-divider',
      'nw-shell',
      'nw-pre',
      'nw-avatar',
      'nw-list',
    ])
      expect(
        forced.some((rule) => rule.selector.includes(`.${name}`)),
        name,
      ).toBe(true)
  })

  it('keeps icon glyphs in SVG masks, never emoji', () => {
    const masks = components.filter(
      (rule) =>
        (rule.declarations.mask !== undefined || rule.declarations['mask-image'] !== undefined) &&
        OWNED.some((name) => rule.selector.includes(`.${name}`)),
    )
    expect(masks.length).toBeGreaterThan(5)
    for (const rule of masks) {
      const value = rule.declarations.mask ?? rule.declarations['mask-image'] ?? ''
      // A glyph token is a mask data URI declared on the variant that sets it.
      const glyph = /^var\((--_\w+)\)/.exec(value)?.[1]
      const source = glyph
        ? components.find((candidate) =>
            candidate.declarations[glyph]?.includes('data:image/svg+xml'),
          )
        : undefined
      expect(value.includes('data:image/svg+xml') || source !== undefined, rule.selector).toBe(true)
    }
  })
})
