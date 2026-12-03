import { expect, test } from 'vitest'
import { defineComponent, h, type VNode } from 'vue'
import {
  NwAlertDialog,
  NwAlertDialogAction,
  NwAlertDialogCancel,
  NwAlertDialogContent,
  NwAlertDialogDescription,
  NwAlertDialogFooter,
  NwAlertDialogHeader,
  NwAlertDialogTitle,
  NwAlertDialogTrigger,
  NwCommandPalette,
  NwContextMenu,
  NwContextMenuContent,
  NwContextMenuItem,
  NwContextMenuTrigger,
  NwDialog,
  NwDialogBody,
  NwDialogClose,
  NwDialogContent,
  NwDialogDescription,
  NwDialogFooter,
  NwDialogHeader,
  NwDialogTitle,
  NwDialogTrigger,
  NwDrawer,
  NwDrawerContent,
  NwDrawerTitle,
  NwDrawerTrigger,
  NwDropdownMenu,
  NwDropdownMenuContent,
  NwDropdownMenuItem,
  NwDropdownMenuTrigger,
  NwHoverCard,
  NwHoverCardContent,
  NwHoverCardTrigger,
  NwMenubar,
  NwMenubarContent,
  NwMenubarItem,
  NwMenubarMenu,
  NwMenubarTrigger,
  NwPopover,
  NwPopoverAnchor,
  NwPopoverContent,
  NwPopoverTrigger,
  NwSheet,
  NwSheetContent,
  NwSheetTitle,
  NwSheetTrigger,
  NwToast,
  NwToastTitle,
  NwToaster,
  NwTooltip,
  NwTooltipContent,
  NwTooltipTrigger,
  useToast,
} from '../../src/components/overlays/index.js'
import { renderFamily } from './helpers.js'

const text = (value: string) => () => value

test.for([
  {
    name: 'NwDialog',
    view: () =>
      h(NwDialog, null, () => [
        h(NwDialogTrigger, null, text('Edit endpoint')),
        h(NwDialogContent, null, () => [
          h(NwDialogHeader, null, () => [
            h(NwDialogTitle, null, text('Endpoint settings')),
            h(NwDialogDescription, null, text('Route traffic.')),
          ]),
          h(NwDialogBody, null, text('Body')),
          h(NwDialogFooter, null, () => h(NwDialogClose, null, text('Discard'))),
        ]),
      ]),
    marker: 'aria-haspopup="dialog"',
  },
  {
    name: 'NwAlertDialog',
    view: () =>
      h(NwAlertDialog, null, () => [
        h(NwAlertDialogTrigger, null, text('Revoke key')),
        h(NwAlertDialogContent, null, () => [
          h(NwAlertDialogHeader, null, () => [
            h(NwAlertDialogTitle, null, text('Revoke access key?')),
            h(NwAlertDialogDescription, null, text('Clients lose access.')),
          ]),
          h(NwAlertDialogFooter, null, () => [
            h(NwAlertDialogCancel, null, text('Keep key')),
            h(NwAlertDialogAction, null, text('Revoke')),
          ]),
        ]),
      ]),
    marker: 'Revoke key</button>',
  },
  {
    name: 'NwSheet',
    view: () =>
      h(NwSheet, null, () => [
        h(NwSheetTrigger, null, text('Open filters')),
        h(NwSheetContent, { side: 'left' }, () => h(NwSheetTitle, null, text('Filters'))),
      ]),
    marker: 'Open filters</button>',
  },
  {
    name: 'NwDrawer',
    view: () =>
      h(NwDrawer, null, () => [
        h(NwDrawerTrigger, null, text('Open logs')),
        h(NwDrawerContent, null, () => h(NwDrawerTitle, null, text('Connection logs'))),
      ]),
    marker: 'Open logs</button>',
  },
  {
    name: 'NwPopover',
    view: () =>
      h(NwPopover, null, () => [
        h(NwPopoverAnchor, null, () => h('span', 'Anchor')),
        h(NwPopoverTrigger, null, text('Relay address')),
        h(NwPopoverContent, null, text('Port 443')),
      ]),
    marker: 'Relay address</button>',
  },
  {
    name: 'NwHoverCard',
    view: () =>
      h(NwHoverCard, null, () => [
        h(NwHoverCardTrigger, { href: '#arc' }, text('Arc relay')),
        h(NwHoverCardContent, null, text('Edge node')),
      ]),
    marker: 'href="#arc"',
  },
  {
    name: 'NwTooltip',
    view: () =>
      h(NwTooltip, null, () => [
        h(NwTooltipTrigger, null, text('Sync')),
        h(NwTooltipContent, null, text('Sync mirrors')),
      ]),
    marker: 'Sync</button>',
  },
  {
    name: 'NwDropdownMenu',
    view: () =>
      h(NwDropdownMenu, null, () => [
        h(NwDropdownMenuTrigger, null, text('Node actions')),
        h(NwDropdownMenuContent, null, () => h(NwDropdownMenuItem, null, text('Restart'))),
      ]),
    marker: 'aria-haspopup="menu"',
  },
  {
    name: 'NwContextMenu',
    view: () =>
      h(NwContextMenu, null, () => [
        h(NwContextMenuTrigger, null, text('Right-click the relay')),
        h(NwContextMenuContent, null, () => h(NwContextMenuItem, null, text('Inspect'))),
      ]),
    marker: 'Right-click the relay</span>',
  },
  {
    name: 'NwMenubar',
    view: () =>
      h(NwMenubar, null, () =>
        h(NwMenubarMenu, { value: 'file' }, () => [
          h(NwMenubarTrigger, null, text('File')),
          h(NwMenubarContent, null, () => h(NwMenubarItem, null, text('New route'))),
        ]),
      ),
    marker: 'role="menubar"',
  },
  {
    name: 'NwCommandPalette',
    view: () =>
      h(NwCommandPalette, {
        commands: [{ value: 'open', label: 'Open terminal' }],
        triggerLabel: 'Run command',
      }),
    marker: 'Run command</button>',
  },
] as const)('renders $name on the server', async ({ view, marker }) => {
  const html = await renderFamily(view)

  expect(html).toContain(marker)
})

test('open portalled overlays render on the server without leaking into the page markup', async () => {
  const views: (() => VNode)[] = [
    () =>
      h(NwDialog, { defaultOpen: true }, () =>
        h(NwDialogContent, null, () => h(NwDialogTitle, null, text('Open dialog'))),
      ),
    () =>
      h(NwDropdownMenu, { defaultOpen: true }, () => [
        h(NwDropdownMenuTrigger, null, text('Menu')),
        h(NwDropdownMenuContent, null, () => h(NwDropdownMenuItem, null, text('Open item'))),
      ]),
    () =>
      h(NwPopover, { defaultOpen: true }, () => [
        h(NwPopoverTrigger, null, text('Popover')),
        h(NwPopoverContent, null, text('Open popover')),
      ]),
  ]
  for (const view of views) {
    const html = await renderFamily(view)

    expect(html).not.toMatch(/Open (dialog|item|popover)/)
  }
})

test('toast content and its viewport wait until the client mounts', async () => {
  const Notifications = defineComponent({
    setup() {
      useToast().toast({ title: 'Queued message' })
      return () =>
        h('section', [
          h('h2', 'Notifications'),
          h(NwToast, null, () => h(NwToastTitle, null, text('Standalone message'))),
          h(NwToaster, { label: 'Notification viewport' }),
        ])
    },
  })
  const html = await renderFamily(() => h(Notifications))

  expect(html).toContain('<h2>Notifications</h2>')
  expect(html).not.toMatch(/Queued message|Standalone message|Notification viewport/)
})
