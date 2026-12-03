<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Primitive, type PrimitiveProps } from 'reka-ui'
import { dialog } from '../../../theme/dialog.js'
import { cn } from '../../../utils/index.js'

/** Scrolling middle region between header and footer. */
export interface NwDialogBodyProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<NwDialogBodyProps>(), { as: 'div' })
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="cn(dialog().body(), props.class)">
    <slot />
  </Primitive>
</template>
