<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Primitive, type PrimitiveProps } from 'reka-ui'
import { alertDialog } from '../../../theme/alert-dialog.js'
import { cn } from '../../../utils/index.js'

/** Action row: put NwAlertDialogCancel first and NwAlertDialogAction last. */
export interface NwAlertDialogFooterProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<NwAlertDialogFooterProps>(), { as: 'div' })
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="cn(alertDialog().footer(), props.class)">
    <slot />
  </Primitive>
</template>
