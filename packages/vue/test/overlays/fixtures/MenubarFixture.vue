<script setup lang="ts">
import { ref } from 'vue'
import type { AcceptableValue } from 'reka-ui'
import {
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
  NwMenubarSub,
  NwMenubarSubContent,
  NwMenubarSubTrigger,
  NwMenubarTrigger,
} from '../../../src/components/overlays/index.js'

const selected = ref('none')
const grid = ref(true)
const flavor = ref<AcceptableValue>('nocturne')
</script>

<template>
  <NwMenubar>
    <NwMenubarMenu value="file">
      <NwMenubarTrigger>File</NwMenubarTrigger>
      <NwMenubarContent>
        <NwMenubarItem @select="selected = 'new'"
          >New route<NwMenubarShortcut>Ctrl+N</NwMenubarShortcut></NwMenubarItem
        >
        <NwMenubarItem @select="selected = 'open'">Open route</NwMenubarItem>
        <NwMenubarSub>
          <NwMenubarSubTrigger>Recent</NwMenubarSubTrigger>
          <NwMenubarSubContent>
            <NwMenubarItem @select="selected = 'edge'">Edge mesh</NwMenubarItem>
            <NwMenubarItem @select="selected = 'core'">Core mesh</NwMenubarItem>
          </NwMenubarSubContent>
        </NwMenubarSub>
        <NwMenubarSeparator />
        <NwMenubarItem intent="danger" @select="selected = 'quit'">Quit</NwMenubarItem>
      </NwMenubarContent>
    </NwMenubarMenu>
    <NwMenubarMenu value="view">
      <NwMenubarTrigger>View</NwMenubarTrigger>
      <NwMenubarContent>
        <NwMenubarCheckboxItem v-model="grid">Show grid</NwMenubarCheckboxItem>
        <NwMenubarSeparator />
        <NwMenubarLabel>Flavor</NwMenubarLabel>
        <NwMenubarRadioGroup v-model="flavor">
          <NwMenubarRadioItem value="nocturne">Nocturne</NwMenubarRadioItem>
          <NwMenubarRadioItem value="abyss">Abyss</NwMenubarRadioItem>
        </NwMenubarRadioGroup>
      </NwMenubarContent>
    </NwMenubarMenu>
    <NwMenubarMenu value="help">
      <NwMenubarTrigger>Help</NwMenubarTrigger>
      <NwMenubarContent>
        <NwMenubarItem @select="selected = 'shortcuts'">Shortcuts</NwMenubarItem>
      </NwMenubarContent>
    </NwMenubarMenu>
  </NwMenubar>
  <output aria-label="Selected action">{{ selected }}</output>
  <output aria-label="Grid">{{ grid }}</output>
  <output aria-label="Flavor">{{ flavor }}</output>
</template>
