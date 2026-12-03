<script lang="ts">
import type { EditableInputProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { EditableVariants } from '../../../theme/editable.js'
export interface NwEditableInputProps extends EditableInputProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: EditableVariants['size']
  /** Accessible name of the text box. */
  readonly label?: string
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { EditableInput, useForwardProps } from 'reka-ui'
import { normalizeClass } from 'vue'
import { editableInput } from '../../../theme/editable.js'

const props = withDefaults(defineProps<NwEditableInputProps>(), { label: 'Editable text' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'size', 'label'))
</script>
<template>
  <EditableInput
    v-bind="forwarded"
    :aria-label="label"
    :class="editableInput({ size, class: normalizeClass(props.class) })"
    ><slot
  /></EditableInput>
</template>
