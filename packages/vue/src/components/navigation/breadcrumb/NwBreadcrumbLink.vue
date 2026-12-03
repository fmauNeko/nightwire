<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { Primitive, useForwardProps, type PrimitiveProps } from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { breadcrumb } from '../../../theme/breadcrumb.js'
export interface NwBreadcrumbLinkProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
  href?: string
}
const props = withDefaults(defineProps<NwBreadcrumbLinkProps>(), { as: 'a' })
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <Primitive v-bind="forwarded" :class="cn(breadcrumb().link(), props.class)"><slot /></Primitive>
</template>
