<script lang="ts">
import type { LabelProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwLabelProps extends LabelProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { Label, useForwardExpose, useForwardProps } from 'reka-ui'
import { normalizeClass } from 'vue'
import { label } from '../../../theme/label.js'

const props = defineProps<NwLabelProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <Label :ref="forwardRef" v-bind="forwarded" :class="label({ class: normalizeClass(props.class) })"
    ><slot
  /></Label>
</template>
