<script lang="ts">
import type { EditablePreviewProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwEditablePreviewProps extends EditablePreviewProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { EditablePreview, useForwardProps } from 'reka-ui'
import { normalizeClass } from 'vue'
import { editable } from '../../../theme/editable.js'

const props = defineProps<NwEditablePreviewProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <EditablePreview
    v-bind="forwarded"
    :class="editable().preview({ class: normalizeClass(props.class) })"
    ><slot v-if="$slots['default']"
  /></EditablePreview>
</template>
