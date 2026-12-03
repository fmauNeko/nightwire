<script lang="ts">
import type { ToggleProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { NwToggleSize, NwToggleVariant } from '../../../theme/toggle.js'

export interface NwToggleProps extends ToggleProps {
  readonly class?: HTMLAttributes['class']
  readonly variant?: NwToggleVariant
  readonly size?: NwToggleSize
}
</script>

<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { Toggle, type ToggleEmits, useForwardPropsEmits } from 'reka-ui'
import { computed } from 'vue'
import { toggle } from '../../../theme/toggle.js'
import { cn } from '../../../utils/cn.js'

const props = defineProps<NwToggleProps>()
const emits = defineEmits<ToggleEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'variant', 'size'), emits)
const classes = computed(() =>
  cn(toggle({ variant: props.variant, size: props.size }), props.class),
)
</script>

<template>
  <Toggle v-bind="forwarded" :class="classes"><slot /></Toggle>
</template>
