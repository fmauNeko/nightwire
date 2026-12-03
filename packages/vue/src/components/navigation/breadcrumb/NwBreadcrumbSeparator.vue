<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { Primitive, useForwardProps, type PrimitiveProps } from 'reka-ui'
import { Slash } from '@lucide/vue'
import { cn } from '../../../utils/index.js'
import { breadcrumb } from '../../../theme/breadcrumb.js'
export interface NwBreadcrumbSeparatorProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
}
const props = withDefaults(defineProps<NwBreadcrumbSeparatorProps>(), { as: 'li' })
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <Primitive
    v-bind="forwarded"
    role="presentation"
    aria-hidden="true"
    :class="cn(breadcrumb().separator(), props.class)"
    ><slot><Slash class="size-3.5 rtl:-scale-x-100" aria-hidden="true" /></slot
  ></Primitive>
</template>
