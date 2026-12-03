<script setup lang="ts">
import { AlignCenter, AlignLeft, AlignRight, Bold, Italic, Plus, Scissors } from '@lucide/vue'
import { ref } from 'vue'
import {
  NwButton,
  NwButtonGroup,
  NwIconButton,
  NwKbd,
  NwKeyHint,
  NwLink,
  NwToggle,
  NwToggleGroup,
  NwToggleGroupItem,
  NwToolbar,
  NwToolbarButton,
  NwToolbarLink,
  NwToolbarSeparator,
  NwToolbarToggleGroup,
  NwToolbarToggleItem,
} from '../../../src/index.js'
import type { NwIntent, NwSize, NwVariant } from '../../../src/index.js'

const intents: readonly NwIntent[] = [
  'primary',
  'secondary',
  'tertiary',
  'neutral',
  'info',
  'success',
  'warning',
  'danger',
]
const variants: readonly NwVariant[] = ['solid', 'soft', 'outline', 'ghost', 'link']
const sizes: readonly NwSize[] = ['xs', 'sm', 'md', 'lg']
const bold = ref(true)
const alignment = ref('left')
const formats = ref(['italic'])
</script>
<template>
  <div class="grid gap-4">
    <h3 class="font-display text-xl font-semibold">Buttons and toggles</h3>
    <div class="flex flex-wrap items-center gap-3" role="group" aria-label="Button intents">
      <NwButton v-for="intent in intents" :key="intent" :intent="intent">{{ intent }}</NwButton>
    </div>
    <div class="flex flex-wrap items-center gap-3" role="group" aria-label="Button variants">
      <NwButton v-for="variant in variants" :key="variant" :variant="variant">{{
        variant
      }}</NwButton>
      <NwButton cut wire glow="sm" variant="soft">Cut and wire</NwButton>
    </div>
    <div
      class="flex flex-wrap items-center gap-3"
      role="group"
      aria-label="Button sizes and states"
    >
      <NwButton v-for="size in sizes" :key="size" :size="size" variant="outline">{{
        size
      }}</NwButton>
      <NwButton disabled>Unavailable</NwButton>
      <NwButton loading>Connecting</NwButton>
      <NwButton as="a" href="#actions" variant="ghost" intent="neutral">As a link</NwButton>
      <NwIconButton label="Attach filter" variant="soft"
        ><Plus class="size-4" aria-hidden="true"
      /></NwIconButton>
    </div>
    <NwButton block variant="soft" intent="tertiary">Block button</NwButton>
    <div class="flex flex-wrap items-center gap-4">
      <NwButtonGroup label="Queue actions">
        <NwButton variant="outline" intent="neutral">Pause</NwButton>
        <NwButton variant="outline" intent="neutral">Resume</NwButton>
        <NwButton variant="outline" intent="danger">Drop</NwButton>
      </NwButtonGroup>
      <NwButtonGroup label="Stacked actions" orientation="vertical">
        <NwButton size="sm" variant="soft">Up</NwButton>
        <NwButton size="sm" variant="soft">Down</NwButton>
      </NwButtonGroup>
    </div>
    <div class="flex flex-wrap items-center gap-4">
      <NwToggle v-model="bold" aria-label="Bold"><Bold aria-hidden="true" /></NwToggle>
      <NwToggle variant="outline" disabled aria-label="Italic (unavailable)"
        ><Italic aria-hidden="true"
      /></NwToggle>
      <NwToggleGroup v-model="alignment" type="single" variant="outline" aria-label="Alignment">
        <NwToggleGroupItem value="left" aria-label="Align left"
          ><AlignLeft aria-hidden="true"
        /></NwToggleGroupItem>
        <NwToggleGroupItem value="center" aria-label="Align center"
          ><AlignCenter aria-hidden="true"
        /></NwToggleGroupItem>
        <NwToggleGroupItem value="right" aria-label="Align right"
          ><AlignRight aria-hidden="true"
        /></NwToggleGroupItem>
      </NwToggleGroup>
    </div>
    <NwToolbar aria-label="Editor tools" class="w-fit">
      <NwToolbarButton icon aria-label="Cut"><Scissors aria-hidden="true" /></NwToolbarButton>
      <NwToolbarSeparator />
      <NwToolbarToggleGroup v-model="formats" type="multiple" aria-label="Format">
        <NwToolbarToggleItem value="bold" aria-label="Bold"
          ><Bold aria-hidden="true"
        /></NwToolbarToggleItem>
        <NwToolbarToggleItem value="italic" aria-label="Italic"
          ><Italic aria-hidden="true"
        /></NwToolbarToggleItem>
      </NwToolbarToggleGroup>
      <NwToolbarSeparator />
      <NwToolbarLink href="#actions">Share</NwToolbarLink>
    </NwToolbar>
    <div class="flex flex-wrap items-center gap-4">
      <span>Press <NwKbd>F8</NwKbd> to focus notifications.</span>
      <NwKeyHint :keys="['Ctrl', 'K']" label="Search" highlight />
      <NwKeyHint :keys="['Shift', 'Enter']" label="Send later" disabled />
      <NwLink href="#overlays">Try notifications</NwLink>
      <NwLink href="#forms" variant="muted">Forms</NwLink>
      <NwLink href="https://github.com" external>Source</NwLink>
    </div>
  </div>
</template>
