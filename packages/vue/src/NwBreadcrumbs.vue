<script setup lang="ts">
import { ChevronRight } from '@lucide/vue'
import { focus } from './theme.js'
withDefaults(
  defineProps<{
    readonly label?: string
    readonly items: readonly { readonly label: string; readonly href?: string }[]
  }>(),
  { label: 'Breadcrumbs' },
)
</script>
<template>
  <nav :aria-label="label">
    <ol class="flex flex-wrap items-center gap-2 text-sm">
      <li v-for="(item, index) in items" :key="index" class="inline-flex items-center gap-2">
        <ChevronRight v-if="index" aria-hidden="true" class="size-4 text-fg-muted rtl:rotate-180" />
        <span v-if="index === items.length - 1" aria-current="page" class="font-semibold">{{
          item.label
        }}</span>
        <a
          v-else-if="item.href"
          :href="item.href"
          :class="['rounded-xs text-fg-muted underline underline-offset-3 hover:text-fg', focus]"
          >{{ item.label }}</a
        >
        <span v-else>{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>
