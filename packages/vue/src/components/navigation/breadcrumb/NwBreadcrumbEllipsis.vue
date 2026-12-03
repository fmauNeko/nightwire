<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { Primitive, useForwardProps, type PrimitiveProps } from 'reka-ui'
import { Ellipsis } from '@lucide/vue'
import { cn } from '../../../utils/index.js'
import { breadcrumb } from '../../../theme/breadcrumb.js'
export interface NwBreadcrumbEllipsisProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
  label?: string
}
const props = withDefaults(defineProps<NwBreadcrumbEllipsisProps>(), {
  as: 'span',
  label: 'More pages',
})
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
</script>
<template>
  <Primitive v-bind="forwarded" :class="cn(breadcrumb().ellipsis(), props.class)"
    ><slot
      ><Ellipsis class="size-4" aria-hidden="true" /><span class="sr-only">{{ label }}</span></slot
    ></Primitive
  >
</template>
