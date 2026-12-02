import { expect, test, vi } from 'vitest'
import nightwire, { buildFlavorScript } from '../src/index.ts'
import type { NightwireOptions } from '../src/index.ts'

async function setup(options: NightwireOptions) {
  const integration = nightwire(options)
  const hook = integration.hooks['astro:config:setup']
  if (!hook) throw new Error('Missing astro:config:setup hook')
  const injectScript = vi.fn()
  const context = new Proxy(
    { injectScript },
    {
      get(target, key) {
        if (key === 'injectScript') return target.injectScript
        throw new Error(`Unexpected setup dependency: ${String(key)}`)
      },
    },
  )
  await Reflect.apply(hook, null, [context])
  return { integration, calls: injectScript.mock.calls }
}

test('injects the head-inline flavor script and the CSS import', async () => {
  const { integration, calls } = await setup({ accent: 'iris' })
  expect(integration.name).toBe('@nightwire/astro')
  expect(calls).toEqual([
    ['head-inline', buildFlavorScript({ accent: 'iris' })],
    ['page-ssr', 'import "@nightwire/css";'],
  ])
})

test('skips the CSS import when css is false', async () => {
  const { calls } = await setup({ css: false })
  expect(calls.map(([stage]) => stage)).toEqual(['head-inline'])
})

test('validates options when the integration is created', () => {
  expect(() => nightwire({ defaultFlavor: 'dawn' as never })).toThrow(/defaultFlavor/)
})

test('injects both token and font imports without the full stylesheet in tokens mode', async () => {
  const { calls } = await setup({ styles: 'tokens', css: false })
  expect(calls.filter(([stage]) => stage === 'page-ssr')).toEqual([
    ['page-ssr', 'import "@nightwire/css/tokens.css";\nimport "@nightwire/css/fonts.css";'],
  ])
})

test('skips CSS imports for styles false', async () => {
  const { calls } = await setup({ styles: false })
  expect(calls.map(([stage]) => stage)).toEqual(['head-inline'])
})
