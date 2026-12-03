<script lang="ts">
import type { EditableEditTriggerProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwEditableEditTriggerProps extends EditableEditTriggerProps {
  readonly class?: HTMLAttributes['class']
  /** Accessible name of the control. */
  readonly label?: string
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { EditableEditTrigger, useForwardProps } from 'reka-ui'
import { normalizeClass } from 'vue'
import { editable } from '../../../theme/editable.js'

const props = withDefaults(defineProps<NwEditableEditTriggerProps>(), { label: 'Edit' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
</script>
<template>
  <EditableEditTrigger
    v-bind="forwarded"
    :aria-label="label"
    :class="editable().trigger({ class: normalizeClass(props.class) })"
    ><slot>{{ label }}</slot></EditableEditTrigger
  >
</template>
