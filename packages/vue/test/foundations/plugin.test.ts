import { expect, test } from 'vitest'
import { render } from 'vitest-browser-vue'
import { createApp, defineComponent, h, resolveComponent } from 'vue'
import * as nightwire from '../../src/index.js'

test('registers every public Nightwire component under its export name', () => {
  const app = createApp(defineComponent({ render: () => h('div') })).use(nightwire.NightwirePlugin)

  const components = Object.entries(nightwire).filter(([name]) => name.startsWith('Nw'))
  for (const [name, component] of components) expect(app.component(name), name).toBe(component)
  expect(app.component('useFlavor')).toBeUndefined()
  expect(app.component('NightwirePlugin')).toBeUndefined()
})

test('globally registered components render without local imports', async () => {
  const Demo = defineComponent({
    render: () =>
      h(resolveComponent('NwProvider'), { flavor: 'lumen' }, () =>
        h(resolveComponent('NwFlavorSelect')),
      ),
  })
  const screen = await render(Demo, { global: { plugins: [nightwire.NightwirePlugin] } })

  await expect.element(screen.getByRole('combobox', { name: 'Flavor' })).toHaveValue('lumen')
})
