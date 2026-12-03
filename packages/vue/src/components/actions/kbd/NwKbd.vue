<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { NwKbdSize } from '../../../theme/kbd.js'

export interface NwKbdProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: NwKbdSize
  /** Primary ink and glow for a bound or active key. */
  readonly highlight?: boolean
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { kbd } from '../../../theme/kbd.js'
import { cn } from '../../../utils/cn.js'

const props = defineProps<NwKbdProps>()
const classes = computed(() =>
  cn(kbd({ size: props.size, highlight: props.highlight }), props.class),
)
</script>

<template>
  <kbd :class="classes"><slot /></kbd>
</template>
