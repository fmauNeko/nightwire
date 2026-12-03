<script lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { InputGroupVariants } from '../../../theme/input-group.js'
export interface NwInputGroupProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: InputGroupVariants['size']
}
</script>
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { Primitive, useForwardProps } from 'reka-ui'
import { normalizeClass } from 'vue'
import { inputGroup } from '../../../theme/input-group.js'
import NwInputGroupAddon from './NwInputGroupAddon.vue'

const props = defineProps<NwInputGroupProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'size'))
</script>
<template>
  <Primitive
    v-bind="forwarded"
    :class="inputGroup({ size }).root({ class: normalizeClass(props.class) })"
    ><NwInputGroupAddon v-if="$slots['start']"><slot name="start" /></NwInputGroupAddon
    ><slot /><NwInputGroupAddon v-if="$slots['end']"><slot name="end" /></NwInputGroupAddon
  ></Primitive>
</template>
