import { useId } from 'reka-ui'
import { expect, test } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent, h } from 'vue'
import { NwProvider } from '../../src/index.js'

test('nested scopes inherit the accent and override the flavor without changing the parent', async () => {
  const screen = await render(NwProvider, {
    props: { flavor: 'nocturne', accent: 'ice' },
    slots: {
      default: () =>
        h(NwProvider, { flavor: 'lumen', dir: 'rtl', locale: 'ar' }, () => h('p', 'Scoped text')),
    },
  })

  const inner = screen.getByText('Scoped text').element().parentElement
  expect(inner?.getAttribute('data-flavor')).toBe('lumen')
  expect(inner?.getAttribute('data-accent')).toBe('ice')
  expect(inner?.getAttribute('dir')).toBe('rtl')
  expect(inner?.getAttribute('lang')).toBe('ar')
  expect(inner?.parentElement?.getAttribute('data-flavor')).toBe('nocturne')
})

test('forwards root attributes and provides Vue IDs to Reka', async () => {
  const IdProbe = defineComponent({
    setup() {
      const id = useId()
      return () => h('output', id)
    },
  })
  const screen = await render(NwProvider, {
    attrs: { 'data-testid': 'scope' },
    slots: { default: () => h(IdProbe) },
  })

  const scope = screen.getByTestId('scope').element()
  expect(scope.hasAttribute('data-flavor')).toBe(false)
  expect(scope.querySelector('output')?.textContent).toMatch(/^reka-v-/)
})
