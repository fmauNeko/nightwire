<script lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export interface NwAlertTitleProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
}
</script>

<script setup lang="ts">
import { Primitive } from 'reka-ui'
import { computed } from 'vue'
import { alertTitle } from '../../../theme/alert.js'
import { cn } from '../../../utils/cn.js'

const props = withDefaults(defineProps<NwAlertTitleProps>(), { as: 'p' })
const classes = computed(() => cn(alertTitle(), props.class))
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="classes"><slot /></Primitive>
</template>
