<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { Primitive, useForwardProps, type PrimitiveProps } from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { breadcrumb } from '../../../theme/breadcrumb.js'
export interface NwBreadcrumbPageProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
}
const props = withDefaults(defineProps<NwBreadcrumbPageProps>(), { as: 'span' })
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <Primitive v-bind="forwarded" aria-current="page" :class="cn(breadcrumb().page(), props.class)"
    ><slot
  /></Primitive>
</template>
