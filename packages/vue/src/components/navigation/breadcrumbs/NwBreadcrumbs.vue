<script setup lang="ts">
import { breadcrumbsSlots } from '../../../theme/breadcrumbs.js'
import { ChevronRight } from '@lucide/vue'
import { focus } from '../../../theme/shared.js'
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
    <ol :class="breadcrumbsSlots.list">
      <li v-for="(item, index) in items" :key="index" :class="breadcrumbsSlots.item">
        <ChevronRight v-if="index" aria-hidden="true" :class="breadcrumbsSlots.separator" />
        <span
          v-if="index === items.length - 1"
          aria-current="page"
          :class="breadcrumbsSlots.current"
          >{{ item.label }}</span
        >
        <a v-else-if="item.href" :href="item.href" :class="[breadcrumbsSlots.link, focus]">{{
          item.label
        }}</a>
        <span v-else>{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>
