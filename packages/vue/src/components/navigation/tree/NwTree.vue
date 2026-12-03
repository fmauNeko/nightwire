<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { TreeRootProps } from 'reka-ui'
export interface NwTreeProps<T extends object, M extends boolean = false> extends TreeRootProps<
  T,
  T,
  M
> {
  class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts" generic="T extends object, M extends boolean = false">
import { reactiveOmit } from '@vueuse/core'
import { TreeRoot, useForwardPropsEmits, useForwardExpose, type TreeRootEmits } from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { tree } from '../../../theme/tree.js'
const props = defineProps<NwTreeProps<T, M>>()
const emits = defineEmits<TreeRootEmits<T, M>>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <TreeRoot
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :get-key="props.getKey"
    :items="props.items"
    :multiple="props.multiple"
    :class="cn(tree().root(), props.class)"
    ><slot v-bind="slotProps"
  /></TreeRoot>
</template>
