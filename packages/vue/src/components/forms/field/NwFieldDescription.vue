<script lang="ts">
import type { FieldDescriptionProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwFieldDescriptionProps extends FieldDescriptionProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { FieldDescription, useForwardProps } from 'reka-ui'
import { normalizeClass } from 'vue'
import { field } from '../../../theme/field.js'

const props = defineProps<NwFieldDescriptionProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <FieldDescription
    v-bind="forwarded"
    :class="field().description({ class: normalizeClass(props.class) })"
    ><slot
  /></FieldDescription>
</template>
