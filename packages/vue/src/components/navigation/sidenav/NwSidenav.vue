<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils/index.js'
import { sidenav } from '../../../theme/sidenav.js'
import NwSidenavList from './NwSidenavList.vue'
import NwSidenavItem from './NwSidenavItem.vue'
import NwSidenavLink from './NwSidenavLink.vue'
export interface NwSidenavEntry {
  readonly href: string
  readonly label: string
  readonly current?: boolean
}
export interface NwSidenavProps {
  class?: HTMLAttributes['class']
  label: string
  /** Renders one link per entry; without it the default slot holds lists and groups. */
  items?: readonly NwSidenavEntry[]
}
const props = defineProps<NwSidenavProps>()
</script>
<template>
  <nav :aria-label="label" :class="cn(sidenav().root(), props.class)">
    <NwSidenavList v-if="items">
      <NwSidenavItem v-for="item in items" :key="item.href">
        <NwSidenavLink :href="item.href" :current="item.current">{{ item.label }}</NwSidenavLink>
      </NwSidenavItem>
    </NwSidenavList>
    <slot v-else />
  </nav>
</template>
