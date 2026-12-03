<script lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export interface NwAlertDescriptionProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
}
</script>

<script setup lang="ts">
import { Primitive } from 'reka-ui'
import { computed } from 'vue'
import { alertDescription } from '../../../theme/alert.js'
import { cn } from '../../../utils/cn.js'

const props = withDefaults(defineProps<NwAlertDescriptionProps>(), { as: 'p' })
const classes = computed(() => cn(alertDescription(), props.class))
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="classes"><slot /></Primitive>
</template>
