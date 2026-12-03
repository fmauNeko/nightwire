<script lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwInputGroupAddonProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { Primitive, useForwardProps } from 'reka-ui'
import { normalizeClass } from 'vue'
import { inputGroup } from '../../../theme/input-group.js'

const props = withDefaults(defineProps<NwInputGroupAddonProps>(), { as: 'span' })
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <Primitive v-bind="forwarded" :class="inputGroup().addon({ class: normalizeClass(props.class) })"
    ><slot
  /></Primitive>
</template>
