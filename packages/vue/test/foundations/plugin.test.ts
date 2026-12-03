import { expect, test } from 'vitest'
import { render } from 'vitest-browser-vue'
import { createApp, defineComponent, h, resolveComponent } from 'vue'
import * as nyxwire from '../../src/index.js'

test('registers every public Nyxwire component under its export name', () => {
  const app = createApp(defineComponent({ render: () => h('div') })).use(nyxwire.NyxwirePlugin)

  const components = Object.entries(nyxwire).filter(([name]) => name.startsWith('Nw'))
  for (const [name, component] of components) expect(app.component(name), name).toBe(component)
  expect(app.component('useFlavor')).toBeUndefined()
  expect(app.component('NyxwirePlugin')).toBeUndefined()
})

test('globally registered components render without local imports', async () => {
  const Demo = defineComponent({
    render: () =>
      h(resolveComponent('NwProvider'), { flavor: 'lumen' }, () =>
        h(resolveComponent('NwFlavorSelect')),
      ),
  })
  const screen = await render(Demo, { global: { plugins: [nyxwire.NyxwirePlugin] } })

  await expect.element(screen.getByRole('combobox', { name: 'Flavor' })).toHaveValue('lumen')
})
