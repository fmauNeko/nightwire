<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Primitive, type PrimitiveProps } from 'reka-ui'
import { dialog } from '../../../theme/dialog.js'
import { cn } from '../../../utils/index.js'

/** Action row pinned to the bottom of the panel; actions align to the end. */
export interface NwDialogFooterProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<NwDialogFooterProps>(), { as: 'div' })
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="cn(dialog().footer(), props.class)">
    <slot />
  </Primitive>
</template>
