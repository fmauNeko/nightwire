<script setup lang="ts">
import { ref } from 'vue'
import {
  NwContextMenu,
  NwContextMenuCheckboxItem,
  NwContextMenuContent,
  NwContextMenuItem,
  NwContextMenuLabel,
  NwContextMenuSeparator,
  NwContextMenuShortcut,
  NwContextMenuSub,
  NwContextMenuSubContent,
  NwContextMenuSubTrigger,
  NwContextMenuTrigger,
  NwProvider,
} from '@nightwire/vue'

const last = ref('none')
const muted = ref(false)
</script>

<template>
  <NwProvider>
    <div class="grid w-full max-w-md gap-3">
      <NwContextMenu>
        <NwContextMenuTrigger
          class="flex h-28 items-center justify-center rounded-lg border border-dashed border-line-strong px-4 text-center text-sm text-fg-muted"
        >
          Right-click this node tile
        </NwContextMenuTrigger>
        <NwContextMenuContent>
          <NwContextMenuLabel>Node hel-01</NwContextMenuLabel>
          <NwContextMenuItem @select="last = 'pinged'">
            Ping
            <NwContextMenuShortcut>P</NwContextMenuShortcut>
          </NwContextMenuItem>
          <NwContextMenuSub>
            <NwContextMenuSubTrigger>Copy</NwContextMenuSubTrigger>
            <NwContextMenuSubContent>
              <NwContextMenuItem @select="last = 'copied address'">Address</NwContextMenuItem>
              <NwContextMenuItem @select="last = 'copied key fingerprint'"
                >Key fingerprint</NwContextMenuItem
              >
            </NwContextMenuSubContent>
          </NwContextMenuSub>
          <NwContextMenuSeparator />
          <NwContextMenuCheckboxItem v-model="muted">Mute alerts</NwContextMenuCheckboxItem>
          <NwContextMenuSeparator />
          <NwContextMenuItem intent="danger" @select="last = 'isolated'">Isolate</NwContextMenuItem>
        </NwContextMenuContent>
      </NwContextMenu>
      <output class="text-sm text-fg-muted">Last action: {{ last }} · muted: {{ muted }}</output>
    </div>
  </NwProvider>
</template>
