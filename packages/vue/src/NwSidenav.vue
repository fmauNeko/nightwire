<script setup lang="ts">
import { focus } from './theme.js'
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
  <nav :aria-label="label" class="min-w-0">
    <ul class="grid gap-1">
      <li v-for="item in items" :key="item.href">
        <a
          :href="item.href"
          :aria-current="item.current ? 'page' : undefined"
          :class="[
            'flex min-h-8 items-center rounded-sm px-3 py-1 text-sm hover:bg-panel-hover aria-[current=page]:bg-panel-active aria-[current=page]:font-semibold',
            focus,
          ]"
          >{{ item.label }}</a
        >
      </li>
    </ul>
  </nav>
</template>
