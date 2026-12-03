<script lang="ts">
import type { SeparatorProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export interface NwSeparatorProps extends SeparatorProps {
  readonly class?: HTMLAttributes['class']
  /** Text shown in the middle of a horizontal separator. */
  readonly label?: string
  /** Wire gradient line with a glow. */
  readonly wire?: boolean
}
</script>

<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { Separator, useForwardProps } from 'reka-ui'
import { computed } from 'vue'
import { separator } from '../../../theme/separator.js'
import { cn } from '../../../utils/cn.js'

const props = defineProps<NwSeparatorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label', 'wire'))
const ui = computed(() =>
  separator({ orientation: props.orientation, labelled: !!props.label, wire: props.wire }),
)
</script>

<template>
  <Separator v-bind="forwarded" :class="cn(ui.base(), props.class)">
    <template v-if="label">
      <span :class="ui.line()" aria-hidden="true" />
      <span :class="ui.label()">{{ label }}</span>
      <span :class="ui.line()" aria-hidden="true" />
    </template>
  </Separator>
</template>
