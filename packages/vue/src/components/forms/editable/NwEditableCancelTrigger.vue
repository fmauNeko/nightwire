<script lang="ts">
import type { EditableCancelTriggerProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwEditableCancelTriggerProps extends EditableCancelTriggerProps {
  readonly class?: HTMLAttributes['class']
  /** Accessible name of the control. */
  readonly label?: string
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { EditableCancelTrigger, useForwardProps } from 'reka-ui'
import { normalizeClass } from 'vue'
import { editable } from '../../../theme/editable.js'

const props = withDefaults(defineProps<NwEditableCancelTriggerProps>(), { label: 'Cancel' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
</script>
<template>
  <EditableCancelTrigger
    v-bind="forwarded"
    :aria-label="label"
    :class="editable().trigger({ class: normalizeClass(props.class) })"
    ><slot>{{ label }}</slot></EditableCancelTrigger
  >
</template>
