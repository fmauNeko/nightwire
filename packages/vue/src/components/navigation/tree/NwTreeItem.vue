<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { TreeItemProps } from 'reka-ui'
export interface NwTreeItemProps<T extends object> extends TreeItemProps<T> {
  class?: HTMLAttributes['class']
  hasChildren?: boolean
}
</script>
<script setup lang="ts" generic="T extends object">
import { reactiveOmit } from '@vueuse/core'
import { TreeItem, useForwardPropsEmits, useForwardExpose, type TreeItemEmits } from 'reka-ui'
import { ChevronRight } from '@lucide/vue'
import { cn } from '../../../utils/index.js'
import { tree } from '../../../theme/tree.js'
const props = defineProps<NwTreeItemProps<T>>()
const emits = defineEmits<TreeItemEmits<T>>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'hasChildren'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <TreeItem
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :value="props.value"
    :level="props.level"
    :style="{ '--nw-tree-level': level }"
    :class="cn(tree().item(), props.class)"
    ><template v-if="!asChild"
      ><ChevronRight v-if="hasChildren" aria-hidden="true" :class="tree().chevron()" /><span
        v-else
        aria-hidden="true"
        :class="tree().leaf()"
        ><span :class="tree().leafMark()" /></span></template
    ><slot v-bind="slotProps"
  /></TreeItem>
</template>
