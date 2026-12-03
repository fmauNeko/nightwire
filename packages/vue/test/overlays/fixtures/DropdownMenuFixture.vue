<script setup lang="ts">
import { ref } from 'vue'
import type { AcceptableValue } from 'reka-ui'
import {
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
} from '../../../src/components/overlays/index.js'

const selected = ref('none')
const pinned = ref(false)
const region = ref<AcceptableValue>('east')
</script>

<template>
  <NwDropdownMenu>
    <NwDropdownMenuTrigger>Node actions</NwDropdownMenuTrigger>
    <NwDropdownMenuContent>
      <NwDropdownMenuLabel>Node</NwDropdownMenuLabel>
      <NwDropdownMenuGroup>
        <NwDropdownMenuItem @select="selected = 'restart'"
          >Restart<NwDropdownMenuShortcut>Ctrl+R</NwDropdownMenuShortcut></NwDropdownMenuItem
        >
        <NwDropdownMenuItem @select="selected = 'logs'">Open logs</NwDropdownMenuItem>
        <NwDropdownMenuItem disabled>Migrate</NwDropdownMenuItem>
        <NwDropdownMenuSub>
          <NwDropdownMenuSubTrigger>Share with</NwDropdownMenuSubTrigger>
          <NwDropdownMenuSubContent>
            <NwDropdownMenuItem @select="selected = 'ops'">Ops team</NwDropdownMenuItem>
            <NwDropdownMenuItem @select="selected = 'audit'">Audit team</NwDropdownMenuItem>
          </NwDropdownMenuSubContent>
        </NwDropdownMenuSub>
      </NwDropdownMenuGroup>
      <NwDropdownMenuSeparator />
      <NwDropdownMenuCheckboxItem v-model="pinned">Pin to dashboard</NwDropdownMenuCheckboxItem>
      <NwDropdownMenuSeparator />
      <NwDropdownMenuLabel>Region</NwDropdownMenuLabel>
      <NwDropdownMenuRadioGroup v-model="region">
        <NwDropdownMenuRadioItem value="east">East</NwDropdownMenuRadioItem>
        <NwDropdownMenuRadioItem value="west">West</NwDropdownMenuRadioItem>
      </NwDropdownMenuRadioGroup>
      <NwDropdownMenuSeparator />
      <NwDropdownMenuItem intent="danger" @select="selected = 'delete'"
        >Delete node</NwDropdownMenuItem
      >
    </NwDropdownMenuContent>
  </NwDropdownMenu>
  <output aria-label="Selected action">{{ selected }}</output>
  <output aria-label="Pinned">{{ pinned }}</output>
  <output aria-label="Region">{{ region }}</output>
</template>
