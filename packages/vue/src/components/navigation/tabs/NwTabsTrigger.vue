<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { TabsTrigger, useForwardProps, useForwardExpose, type TabsTriggerProps } from 'reka-ui'
import { cn } from '../../../utils/index.js'
import { tabs } from '../../../theme/tabs.js'
export interface NwTabsTriggerProps extends TabsTriggerProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<NwTabsTriggerProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <TabsTrigger :ref="forwardRef" v-bind="forwarded" :class="cn(tabs().trigger(), props.class)"
    ><slot
  /></TabsTrigger>
</template>
