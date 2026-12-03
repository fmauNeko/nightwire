<script lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export interface NwCardDescriptionProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
}
</script>

<script setup lang="ts">
import { Primitive } from 'reka-ui'
import { computed } from 'vue'
import { card } from '../../../theme/card.js'
import { cn } from '../../../utils/cn.js'

const props = withDefaults(defineProps<NwCardDescriptionProps>(), { as: 'p' })
const classes = computed(() => cn(card().description(), props.class))
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="classes" data-slot="card-description"
    ><slot
  /></Primitive>
</template>
