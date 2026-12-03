<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { Primitive, useForwardProps, type PrimitiveProps } from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { breadcrumb } from '../../../theme/breadcrumb.js'
import NwBreadcrumbList from './NwBreadcrumbList.vue'
import NwBreadcrumbItem from './NwBreadcrumbItem.vue'
import NwBreadcrumbLink from './NwBreadcrumbLink.vue'
import NwBreadcrumbPage from './NwBreadcrumbPage.vue'
import NwBreadcrumbSeparator from './NwBreadcrumbSeparator.vue'
export interface NwBreadcrumbEntry {
  readonly label: string
  readonly href?: string
}
export interface NwBreadcrumbProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
  label?: string
  /** Renders the trail from data; the last entry is the current page. */
  items?: readonly NwBreadcrumbEntry[]
}
const props = withDefaults(defineProps<NwBreadcrumbProps>(), { as: 'nav', label: 'Breadcrumb' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label', 'items'))
</script>
<template>
  <Primitive v-bind="forwarded" :aria-label="label" :class="cn(breadcrumb().root(), props.class)">
    <NwBreadcrumbList v-if="items">
      <template v-for="(item, index) in items" :key="index">
        <NwBreadcrumbSeparator v-if="index > 0" />
        <NwBreadcrumbItem>
          <NwBreadcrumbPage v-if="index === items.length - 1">{{ item.label }}</NwBreadcrumbPage>
          <NwBreadcrumbLink v-else-if="item.href" :href="item.href">{{
            item.label
          }}</NwBreadcrumbLink>
          <span v-else>{{ item.label }}</span>
        </NwBreadcrumbItem>
      </template>
    </NwBreadcrumbList>
    <slot v-else />
  </Primitive>
</template>
