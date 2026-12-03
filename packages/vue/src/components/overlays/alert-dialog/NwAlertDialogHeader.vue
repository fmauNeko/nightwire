<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Primitive, type PrimitiveProps } from 'reka-ui'
import { alertDialog } from '../../../theme/alert-dialog.js'
import { cn } from '../../../utils/index.js'

export interface NwAlertDialogHeaderProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<NwAlertDialogHeaderProps>(), { as: 'div' })
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="cn(alertDialog().header(), props.class)">
    <slot />
  </Primitive>
</template>
