<script lang="ts">
import type { FieldLabelProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwFieldLabelProps extends FieldLabelProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { FieldLabel, injectFieldRootContext, useForwardProps } from 'reka-ui'
import { normalizeClass } from 'vue'
import { label, labelRequired } from '../../../theme/label.js'

const props = defineProps<NwFieldLabelProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const field = injectFieldRootContext()
</script>
<template>
  <FieldLabel v-bind="forwarded" :class="label({ class: normalizeClass(props.class) })"
    ><slot /><span v-if="field.required.value" aria-hidden="true" :class="labelRequired"
      >*</span
    ></FieldLabel
  >
</template>
