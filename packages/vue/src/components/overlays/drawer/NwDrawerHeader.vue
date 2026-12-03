<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Primitive, type PrimitiveProps } from 'reka-ui'
import { drawer } from '../../../theme/drawer.js'
import { cn } from '../../../utils/index.js'

export interface NwDrawerHeaderProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<NwDrawerHeaderProps>(), { as: 'div' })
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="cn(drawer().header(), props.class)">
    <slot />
  </Primitive>
</template>
