<script setup lang="ts">
import { ref } from 'vue'
import type { AcceptableValue } from 'reka-ui'
import {
  NwContextMenu,
  NwContextMenuCheckboxItem,
  NwContextMenuContent,
  NwContextMenuItem,
  NwContextMenuLabel,
  NwContextMenuRadioGroup,
  NwContextMenuRadioItem,
  NwContextMenuSeparator,
  NwContextMenuShortcut,
  NwContextMenuSub,
  NwContextMenuSubContent,
  NwContextMenuSubTrigger,
  NwContextMenuTrigger,
} from '../../../src/components/overlays/index.js'

const selected = ref('none')
const muted = ref(false)
const sort = ref<AcceptableValue>('name')
</script>

<template>
  <NwContextMenu>
    <NwContextMenuTrigger style="display: block; width: 288px; height: 160px; margin: 24px">
      Arc relay. Right-click for options.
    </NwContextMenuTrigger>
    <NwContextMenuContent>
      <NwContextMenuLabel>Arc relay</NwContextMenuLabel>
      <NwContextMenuItem @select="selected = 'connect'"
        >Connect<NwContextMenuShortcut>C</NwContextMenuShortcut></NwContextMenuItem
      >
      <NwContextMenuItem @select="selected = 'inspect'">Inspect</NwContextMenuItem>
      <NwContextMenuSub>
        <NwContextMenuSubTrigger>Move to</NwContextMenuSubTrigger>
        <NwContextMenuSubContent>
          <NwContextMenuItem @select="selected = 'staging'">Staging</NwContextMenuItem>
          <NwContextMenuItem @select="selected = 'archive'">Archive</NwContextMenuItem>
        </NwContextMenuSubContent>
      </NwContextMenuSub>
      <NwContextMenuSeparator />
      <NwContextMenuCheckboxItem v-model="muted">Mute alerts</NwContextMenuCheckboxItem>
      <NwContextMenuRadioGroup v-model="sort">
        <NwContextMenuRadioItem value="name">Sort by name</NwContextMenuRadioItem>
        <NwContextMenuRadioItem value="latency">Sort by latency</NwContextMenuRadioItem>
      </NwContextMenuRadioGroup>
      <NwContextMenuSeparator />
      <NwContextMenuItem intent="danger" @select="selected = 'remove'">Remove</NwContextMenuItem>
    </NwContextMenuContent>
  </NwContextMenu>
  <output aria-label="Selected action">{{ selected }}</output>
  <output aria-label="Muted">{{ muted }}</output>
  <output aria-label="Sort">{{ sort }}</output>
</template>
