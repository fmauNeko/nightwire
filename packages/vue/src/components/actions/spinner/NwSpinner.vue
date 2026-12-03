<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { NwSpinnerIntent, NwSpinnerSize } from '../../../theme/spinner.js'

export interface NwSpinnerProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: NwSpinnerSize
  /** Ink of the spinner; `current` follows the text color. */
  readonly intent?: NwSpinnerIntent
  /** Announced through the status role. */
  readonly label?: string
  /** Purely visual (no status role); for controls that carry their own busy state. */
  readonly decorative?: boolean
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { spinner } from '../../../theme/spinner.js'
import { cn } from '../../../utils/cn.js'

const props = withDefaults(defineProps<NwSpinnerProps>(), { label: 'Loading' })
const classes = computed(() => cn(spinner({ size: props.size, intent: props.intent }), props.class))
</script>

<template>
  <span v-if="decorative" :class="classes" aria-hidden="true" />
  <span v-else :class="classes" role="status"
    ><span class="sr-only">{{ label }}</span></span
  >
</template>
