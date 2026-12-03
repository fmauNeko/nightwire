<script lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { NwSkeletonShape } from '../../../theme/skeleton.js'

export interface NwSkeletonProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
  readonly shape?: NwSkeletonShape
  /** Turns the shimmer sweep off; reduced motion always does. */
  readonly static?: boolean
}
</script>

<script setup lang="ts">
import { Primitive } from 'reka-ui'
import { computed } from 'vue'
import { skeleton } from '../../../theme/skeleton.js'
import { cn } from '../../../utils/cn.js'

const props = withDefaults(defineProps<NwSkeletonProps>(), { as: 'div' })
const classes = computed(() =>
  cn(skeleton({ shape: props.shape, animated: !props.static }), props.class),
)
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="classes" aria-hidden="true" data-slot="skeleton"
    ><slot
  /></Primitive>
</template>
