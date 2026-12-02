<script setup lang="ts">
import { sidenavSlots } from '../../../theme/sidenav.js'
import { focus } from '../../../theme/shared.js'
defineProps<{
  readonly label: string
  readonly items: readonly {
    readonly href: string
    readonly label: string
    readonly current?: boolean
  }[]
}>()
</script>
<template>
  <nav :aria-label="label" :class="sidenavSlots.root">
    <ul :class="sidenavSlots.list">
      <li v-for="item in items" :key="item.href">
        <a
          :href="item.href"
          :aria-current="item.current ? 'page' : undefined"
          :class="[sidenavSlots.link, focus]"
          >{{ item.label }}</a
        >
      </li>
    </ul>
  </nav>
</template>
