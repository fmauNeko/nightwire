<script setup lang="ts">
import { ref } from 'vue'
import type { AcceptableValue } from 'reka-ui'
import {
  NwButton,
  NwContextMenu,
  NwContextMenuContent,
  NwContextMenuItem,
  NwContextMenuLabel,
  NwContextMenuSeparator,
  NwContextMenuShortcut,
  NwContextMenuTrigger,
  NwDropdownMenu,
  NwDropdownMenuCheckboxItem,
  NwDropdownMenuContent,
  NwDropdownMenuGroup,
  NwDropdownMenuItem,
  NwDropdownMenuLabel,
  NwDropdownMenuRadioGroup,
  NwDropdownMenuRadioItem,
  NwDropdownMenuSeparator,
  NwDropdownMenuShortcut,
  NwDropdownMenuSub,
  NwDropdownMenuSubContent,
  NwDropdownMenuSubTrigger,
  NwDropdownMenuTrigger,
  NwMenubar,
  NwMenubarCheckboxItem,
  NwMenubarContent,
  NwMenubarItem,
  NwMenubarLabel,
  NwMenubarMenu,
  NwMenubarRadioGroup,
  NwMenubarRadioItem,
  NwMenubarSeparator,
  NwMenubarShortcut,
  NwMenubarTrigger,
} from '../../../src/index.js'

const selection = ref('none')
const pinned = ref(true)
const region = ref<AcceptableValue>('east')
const grid = ref(true)
const density = ref<AcceptableValue>('comfortable')
</script>
<template>
  <div class="grid gap-4">
    <h3 class="font-display text-xl font-semibold">Menus</h3>
    <div class="flex flex-wrap items-center gap-3">
      <NwDropdownMenu>
        <NwDropdownMenuTrigger as-child>
          <NwButton variant="outline" intent="neutral">Node actions</NwButton>
        </NwDropdownMenuTrigger>
        <NwDropdownMenuContent align="start">
          <NwDropdownMenuLabel>Node</NwDropdownMenuLabel>
          <NwDropdownMenuGroup>
            <NwDropdownMenuItem @select="selection = 'restart'">
              Restart<NwDropdownMenuShortcut>Ctrl+R</NwDropdownMenuShortcut>
            </NwDropdownMenuItem>
            <NwDropdownMenuItem @select="selection = 'logs'">Open logs</NwDropdownMenuItem>
            <NwDropdownMenuItem disabled>Migrate</NwDropdownMenuItem>
            <NwDropdownMenuSub>
              <NwDropdownMenuSubTrigger>Share with</NwDropdownMenuSubTrigger>
              <NwDropdownMenuSubContent>
                <NwDropdownMenuItem @select="selection = 'ops'">Ops team</NwDropdownMenuItem>
                <NwDropdownMenuItem @select="selection = 'audit'">Audit team</NwDropdownMenuItem>
              </NwDropdownMenuSubContent>
            </NwDropdownMenuSub>
          </NwDropdownMenuGroup>
          <NwDropdownMenuSeparator />
          <NwDropdownMenuCheckboxItem v-model="pinned">Pin to dashboard</NwDropdownMenuCheckboxItem>
          <NwDropdownMenuSeparator />
          <NwDropdownMenuLabel inset>Region</NwDropdownMenuLabel>
          <NwDropdownMenuRadioGroup v-model="region">
            <NwDropdownMenuRadioItem value="east">East</NwDropdownMenuRadioItem>
            <NwDropdownMenuRadioItem value="west">West</NwDropdownMenuRadioItem>
          </NwDropdownMenuRadioGroup>
          <NwDropdownMenuSeparator />
          <NwDropdownMenuItem intent="danger" @select="selection = 'delete'">
            Delete node
          </NwDropdownMenuItem>
        </NwDropdownMenuContent>
      </NwDropdownMenu>
      <NwContextMenu>
        <NwContextMenuTrigger
          class="grid h-24 w-64 place-items-center border border-dashed border-line-strong text-sm text-fg-muted"
        >
          Right-click this relay
        </NwContextMenuTrigger>
        <NwContextMenuContent variant="glass">
          <NwContextMenuLabel>Arc relay</NwContextMenuLabel>
          <NwContextMenuItem @select="selection = 'connect'">
            Connect<NwContextMenuShortcut>C</NwContextMenuShortcut>
          </NwContextMenuItem>
          <NwContextMenuItem @select="selection = 'inspect'">Inspect</NwContextMenuItem>
          <NwContextMenuSeparator />
          <NwContextMenuItem intent="danger" @select="selection = 'remove'"
            >Remove</NwContextMenuItem
          >
        </NwContextMenuContent>
      </NwContextMenu>
      <span class="text-sm text-fg-muted">
        Selected: {{ selection }}, pinned: {{ pinned }}, region: {{ region }}
      </span>
    </div>
    <NwMenubar>
      <NwMenubarMenu value="file">
        <NwMenubarTrigger>File</NwMenubarTrigger>
        <NwMenubarContent>
          <NwMenubarItem @select="selection = 'new-route'">
            New route<NwMenubarShortcut>Ctrl+N</NwMenubarShortcut>
          </NwMenubarItem>
          <NwMenubarItem @select="selection = 'open-route'">Open route</NwMenubarItem>
          <NwMenubarSeparator />
          <NwMenubarItem intent="danger" @select="selection = 'quit'">Quit</NwMenubarItem>
        </NwMenubarContent>
      </NwMenubarMenu>
      <NwMenubarMenu value="view">
        <NwMenubarTrigger>View</NwMenubarTrigger>
        <NwMenubarContent>
          <NwMenubarCheckboxItem v-model="grid">Show grid</NwMenubarCheckboxItem>
          <NwMenubarSeparator />
          <NwMenubarLabel inset>Density</NwMenubarLabel>
          <NwMenubarRadioGroup v-model="density">
            <NwMenubarRadioItem value="comfortable">Comfortable</NwMenubarRadioItem>
            <NwMenubarRadioItem value="compact">Compact</NwMenubarRadioItem>
          </NwMenubarRadioGroup>
        </NwMenubarContent>
      </NwMenubarMenu>
    </NwMenubar>
  </div>
</template>
