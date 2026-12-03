<script lang="ts">
import type { EditableSubmitTriggerProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwEditableSubmitTriggerProps extends EditableSubmitTriggerProps {
  readonly class?: HTMLAttributes['class']
  /** Accessible name of the control. */
  readonly label?: string
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { EditableSubmitTrigger, useForwardProps } from 'reka-ui'
import { normalizeClass } from 'vue'
import { editable } from '../../../theme/editable.js'

const props = withDefaults(defineProps<NwEditableSubmitTriggerProps>(), { label: 'Submit' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
</script>
<template>
  <EditableSubmitTrigger
    v-bind="forwarded"
    :aria-label="label"
    :class="editable().trigger({ class: normalizeClass(props.class) })"
    ><slot>{{ label }}</slot></EditableSubmitTrigger
  >
</template>
