<script lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export interface NwCardTitleProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
}
</script>

<script setup lang="ts">
import { Primitive } from 'reka-ui'
import { computed } from 'vue'
import { card } from '../../../theme/card.js'
import { cn } from '../../../utils/cn.js'

const props = withDefaults(defineProps<NwCardTitleProps>(), { as: 'h3' })
const classes = computed(() => cn(card().title(), props.class))
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="classes" data-slot="card-title"
    ><slot
  /></Primitive>
</template>
