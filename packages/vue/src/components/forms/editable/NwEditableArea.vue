<script lang="ts">
import type { EditableAreaProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwEditableAreaProps extends EditableAreaProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { EditableArea, useForwardProps } from 'reka-ui'
import { normalizeClass } from 'vue'
import { editable } from '../../../theme/editable.js'

const props = defineProps<NwEditableAreaProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <EditableArea v-bind="forwarded" :class="editable().area({ class: normalizeClass(props.class) })"
    ><slot
  /></EditableArea>
</template>
