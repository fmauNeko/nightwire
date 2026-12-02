import { createSSRApp, h } from 'vue'
import type { VNode } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { NwProvider } from '../../src/foundations/index.js'

/** Server-renders a view inside NwProvider, without Vue's fragment and v-if comment markers. */
export async function renderFamily(view: () => VNode): Promise<string> {
  const html = await renderToString(
    createSSRApp({
      render: () => h(NwProvider, { flavor: 'nocturne' }, view),
    }),
  )
  return html.replace(/<!--[\s\S]*?-->/g, '')
}
