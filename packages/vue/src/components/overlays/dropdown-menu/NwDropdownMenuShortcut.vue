<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { menu } from '../../../theme/menu.js'
import { cn } from '../../../utils/index.js'

/** Key hint at the end of a menu item, e.g. `Ctrl+K`; shared by every menu kind. */
export interface NwDropdownMenuShortcutProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<NwDropdownMenuShortcutProps>()
</script>

<template>
  <span :class="cn(menu().shortcut(), props.class)"><slot /></span>
</template>
