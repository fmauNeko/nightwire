import { expect, test } from 'vitest'
import { defineComponent, h } from 'vue'
import {
  NwDialog,
  NwDrawer,
  NwDropdownMenu,
  NwPopover,
  NwTooltip,
  NwCommandPalette,
  NwToast,
  NwToaster,
  useToast,
} from '../../src/components/overlays/index.js'
import { renderFamily } from './helpers.js'

test.for([
  {
    name: 'NwDialog',
    node: h(NwDialog, {
      title: 'Details',
      description: 'Inspect the endpoint.',
      triggerLabel: 'Read details',
    }),
    marker: 'Read details</button>',
  },
  {
    name: 'NwDrawer',
    node: h(NwDrawer, {
      title: 'Logs',
      description: 'Read the connection logs.',
      triggerLabel: 'Read logs',
    }),
    marker: 'Read logs</button>',
  },
  {
    name: 'NwDropdownMenu',
    node: h(NwDropdownMenu, {
      label: 'Endpoint actions',
      items: [{ value: 'copy', label: 'Copy' }],
    }),
    marker: 'aria-haspopup="menu"',
  },
  {
    name: 'NwPopover',
    node: h(NwPopover, { label: 'Show address' }),
    marker: 'Show address</button>',
  },
  {
    name: 'NwTooltip',
    node: h(NwTooltip, { text: 'Contextual hint' }, () => h('button', 'Focus for help')),
    marker: 'Focus for help</button>',
  },
  {
    name: 'NwCommandPalette',
    node: h(NwCommandPalette, {
      commands: [{ value: 'open', label: 'Open terminal' }],
      triggerLabel: 'Run command',
    }),
    marker: 'Run command</button>',
  },
] as const)('renders $name on the server', async ({ node, marker }) => {
  const html = await renderFamily(() => node)

  expect(html).toContain(marker)
})

test('defer toast content and its viewport until the client mounts', async () => {
  const Notifications = defineComponent({
    setup() {
      useToast().add({ title: 'Queued message' })
      return () =>
        h('section', [
          h('h2', 'Notifications'),
          h(NwToast, { title: 'Standalone message' }),
          h(NwToaster, { label: 'Notification viewport' }),
        ])
    },
  })
  const html = await renderFamily(() => h(Notifications))

  expect(html).toContain('<h2>Notifications</h2>')
  expect(html).not.toMatch(/Queued message|Standalone message|Notification viewport/)
})
