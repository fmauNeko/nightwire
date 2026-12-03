<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { Primitive, useForwardProps, type PrimitiveProps } from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { navbar } from '../../../theme/navbar.js'
export interface NwNavbarBrandProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
  href?: string
}
const props = withDefaults(defineProps<NwNavbarBrandProps>(), { as: 'a' })
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <Primitive v-bind="forwarded" :class="cn(navbar().brand(), props.class)"><slot /></Primitive>
</template>
