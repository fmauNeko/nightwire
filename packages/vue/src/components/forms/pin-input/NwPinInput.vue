<script lang="ts">
import type { PinInputRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
export interface NwPinInputProps<
  Type extends 'text' | 'number' = 'text',
> extends PinInputRootProps<Type> {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts" generic="Type extends 'text' | 'number' = 'text'">
import { reactiveOmit } from '@vueuse/core'
import { PinInputRoot, useForwardPropsEmits, type PinInputRootEmits } from 'reka-ui'
import { normalizeClass } from 'vue'
import { pinInput } from '../../../theme/pin-input.js'

const props = defineProps<NwPinInputProps<Type>>()
const emit = defineEmits<PinInputRootEmits<Type>>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emit)
</script>
<template>
  <PinInputRoot
    v-slot="scope"
    v-bind="forwarded"
    :class="pinInput({ class: normalizeClass(props.class) })"
    ><slot v-bind="scope"
  /></PinInputRoot>
</template>
