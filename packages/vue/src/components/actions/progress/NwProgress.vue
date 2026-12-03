<script lang="ts">
import type { ProgressRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { NwIntent, NwSize } from '../../../types.js'

export interface NwProgressProps extends ProgressRootProps {
  readonly class?: HTMLAttributes['class']
  readonly intent?: NwIntent
  readonly size?: NwSize
  /** Glow around the track. */
  readonly glow?: boolean
  /** Accessible name when there is no visible label. */
  readonly label?: string
}
</script>

<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import {
  ProgressIndicator,
  ProgressRoot,
  type ProgressRootEmits,
  useForwardPropsEmits,
} from 'reka-ui'
import { computed } from 'vue'
import { progress } from '../../../theme/progress.js'
import { cn } from '../../../utils/cn.js'

const props = defineProps<NwProgressProps>()
const emits = defineEmits<ProgressRootEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'intent', 'size', 'glow', 'label'),
  emits,
)
const indeterminate = computed(() => props.modelValue === null || props.modelValue === undefined)
const max = computed(() => props.max ?? 100)
const percent = computed(() =>
  Math.min(100, Math.max(0, ((props.modelValue ?? 0) / max.value) * 100)),
)
const ui = computed(() =>
  progress({
    intent: props.intent,
    size: props.size,
    glow: props.glow,
    indeterminate: indeterminate.value,
  }),
)
</script>

<template>
  <ProgressRoot v-bind="forwarded" :aria-label="label" :class="cn(ui.base(), props.class)">
    <ProgressIndicator
      :class="ui.indicator()"
      :style="indeterminate ? undefined : { '--_progress': `${percent}%` }"
    />
  </ProgressRoot>
</template>
