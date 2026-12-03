<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { Primitive, useForwardProps, type PrimitiveProps } from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { sidenav } from '../../../theme/sidenav.js'
export interface NwSidenavListProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
}
const props = withDefaults(defineProps<NwSidenavListProps>(), { as: 'ul' })
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <Primitive v-bind="forwarded" :class="cn(sidenav().list(), props.class)"><slot /></Primitive>
</template>
