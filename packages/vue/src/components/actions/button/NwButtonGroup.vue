<script lang="ts">
import type { HTMLAttributes } from 'vue'

export interface NwButtonGroupProps {
  readonly class?: HTMLAttributes['class']
  readonly orientation?: 'horizontal' | 'vertical'
  /** Accessible name of the group. */
  readonly label?: string
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { buttonGroup } from '../../../theme/button-group.js'
import { cn } from '../../../utils/cn.js'

const props = withDefaults(defineProps<NwButtonGroupProps>(), { orientation: 'horizontal' })
const classes = computed(() => cn(buttonGroup({ orientation: props.orientation }), props.class))
</script>

<template>
  <div role="group" :aria-label="label" :data-orientation="orientation" :class="classes">
    <slot />
  </div>
</template>
