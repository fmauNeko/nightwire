<script lang="ts">
import type { EditableRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwEditableProps extends EditableRootProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { EditableRoot, useForwardPropsEmits, type EditableRootEmits } from 'reka-ui'
import { normalizeClass } from 'vue'
import { editable } from '../../../theme/editable.js'

const props = defineProps<NwEditableProps>()
const emit = defineEmits<EditableRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emit)
</script>
<template>
  <EditableRoot
    v-slot="scope"
    v-bind="forwarded"
    :class="editable().root({ class: normalizeClass(props.class) })"
    ><slot v-bind="scope"
  /></EditableRoot>
</template>
